import jsQR from 'jsqr';

/**
 * Universal Multi-Pass QR Decoder Engine
 * Specializing in Dotted QR Codes (Paytm, PhonePe, WhatsApp Web),
 * Colored Gradient QR Codes, Inverted Dark-Mode QR Codes, and Low-Contrast Targets.
 */
export function decodeAdvancedQRFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): string | null {
  // ---------------------------------------------------------------------------
  // PASS 1: Standard Direct Frame Scan
  // ---------------------------------------------------------------------------
  let imageData = ctx.getImageData(0, 0, width, height);
  let code = jsQR(imageData.data, width, height, { inversionAttempts: 'attemptBoth' });
  if (code && code.data) return code.data;

  // ---------------------------------------------------------------------------
  // PASS 2: Grayscale + Adaptive Binarization
  // ---------------------------------------------------------------------------
  const binarized = new Uint8ClampedArray(imageData.data);
  for (let i = 0; i < binarized.length; i += 4) {
    const lum = 0.299 * binarized[i] + 0.587 * binarized[i + 1] + 0.114 * binarized[i + 2];
    const val = lum > 120 ? 255 : 0;
    binarized[i] = val;
    binarized[i + 1] = val;
    binarized[i + 2] = val;
  }
  code = jsQR(binarized, width, height, { inversionAttempts: 'attemptBoth' });
  if (code && code.data) return code.data;

  // ---------------------------------------------------------------------------
  // PASS 3: DOTTED QR RECONSTRUCTION (Morphological 5x5 Dilation)
  // Connects separated circular dots into solid QR matrix blocks!
  // Specifically solves Paytm/PhonePe/WhatsApp Dotted QR Code scanning.
  // ---------------------------------------------------------------------------
  const dilated = new Uint8ClampedArray(binarized);
  const rowBytes = width * 4;
  const radius = 3; // 5x5 kernel dilation

  for (let y = radius; y < height - radius; y += 2) {
    for (let x = radius; x < width - radius; x += 2) {
      const idx = y * rowBytes + x * 4;
      // If black dot detected, expand black color to surrounding 5x5 neighborhood
      if (binarized[idx] === 0) {
        for (let dy = -radius; dy <= radius; dy++) {
          const nRow = (y + dy) * rowBytes;
          for (let dx = -radius; dx <= radius; dx++) {
            const nIdx = nRow + (x + dx) * 4;
            dilated[nIdx] = 0;
            dilated[nIdx + 1] = 0;
            dilated[nIdx + 2] = 0;
          }
        }
      }
    }
  }

  code = jsQR(dilated, width, height, { inversionAttempts: 'attemptBoth' });
  if (code && code.data) return code.data;

  // ---------------------------------------------------------------------------
  // PASS 4: Heavy 7x7 Morphological Dilation (For Large-Gap Micro-Dot QR Codes)
  // ---------------------------------------------------------------------------
  const heavyDilated = new Uint8ClampedArray(dilated);
  const radiusHeavy = 5;

  for (let y = radiusHeavy; y < height - radiusHeavy; y += 3) {
    for (let x = radiusHeavy; x < width - radiusHeavy; x += 3) {
      const idx = y * rowBytes + x * 4;
      if (dilated[idx] === 0) {
        for (let dy = -radiusHeavy; dy <= radiusHeavy; dy++) {
          const nRow = (y + dy) * rowBytes;
          for (let dx = -radiusHeavy; dx <= radiusHeavy; dx++) {
            const nIdx = nRow + (x + dx) * 4;
            heavyDilated[nIdx] = 0;
            heavyDilated[nIdx + 1] = 0;
            heavyDilated[nIdx + 2] = 0;
          }
        }
      }
    }
  }

  code = jsQR(heavyDilated, width, height, { inversionAttempts: 'attemptBoth' });
  if (code && code.data) return code.data;

  // ---------------------------------------------------------------------------
  // PASS 5: Inverted Color Scan (White dots on Dark Backgrounds)
  // ---------------------------------------------------------------------------
  for (let i = 0; i < binarized.length; i += 4) {
    const inv = 255 - binarized[i];
    binarized[i] = inv;
    binarized[i + 1] = inv;
    binarized[i + 2] = inv;
  }

  code = jsQR(binarized, width, height, { inversionAttempts: 'attemptBoth' });
  if (code && code.data) return code.data;

  // ---------------------------------------------------------------------------
  // PASS 6: Color Channel Isolation (R, G, B channels individually)
  // ---------------------------------------------------------------------------
  for (let c = 0; c < 3; c++) {
    const chData = new Uint8ClampedArray(imageData.data);
    for (let i = 0; i < chData.length; i += 4) {
      const v = chData[i + c] > 120 ? 255 : 0;
      chData[i] = v;
      chData[i + 1] = v;
      chData[i + 2] = v;
    }
    code = jsQR(chData, width, height, { inversionAttempts: 'attemptBoth' });
    if (code && code.data) return code.data;
  }

  return null;
}
