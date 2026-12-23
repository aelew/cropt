import type { Cropper } from '@zriz/core';
import { imageOf } from '@zriz/core/dom';

// each layer halves the last, so small avatars avoid aliasing from one large downscale
const LAYER_SIZES = [512, 256, 128, 64];

/**
 * Draws the current crop once per frame, then copies it to every attached
 * avatar canvas. It reads the same export plan that `exportCrop` uses.
 */
export class CropPainter {
  readonly #avatars = new Set<HTMLCanvasElement>();
  #layers: Array<HTMLCanvasElement> = [];
  #hasCrop = false;

  attach(avatar: HTMLCanvasElement) {
    this.#avatars.add(avatar);
    this.#copyTo(avatar);

    return () => {
      this.#avatars.delete(avatar);
    };
  }

  paint(cropper: Cropper) {
    const image = imageOf(cropper);
    const plan = cropper.getPixelCrop();

    if (!image || !plan) {
      return;
    }

    if (this.#layers.length === 0) {
      this.#layers = LAYER_SIZES.map(createLayer);
    }

    const [base, ...rest] = this.#layers;
    const context = prepare(base);

    // the plan maps source pixels, while the preview bitmap can be smaller
    const scale = base.width / plan.width;
    const [a, b, c, d, e, f] = plan.forward;

    context.setTransform(
      a * scale,
      b * scale,
      c * scale,
      d * scale,
      e * scale,
      f * scale
    );
    context.drawImage(image.preview, 0, 0, image.width, image.height);

    let previous = base;

    for (const layer of rest) {
      prepare(layer).drawImage(previous, 0, 0, layer.width, layer.height);
      previous = layer;
    }

    this.#hasCrop = true;

    for (const avatar of this.#avatars) {
      this.#copyTo(avatar);
    }
  }

  #copyTo(avatar: HTMLCanvasElement) {
    if (!this.#hasCrop) {
      return;
    }

    const layer =
      this.#layers.filter(({ width }) => width >= avatar.width).at(-1) ??
      this.#layers[0];

    prepare(avatar).drawImage(layer, 0, 0, avatar.width, avatar.height);
  }
}

function createLayer(size: number) {
  const canvas = document.createElement('canvas');

  canvas.width = size;
  canvas.height = size;

  return canvas;
}

function prepare(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');

  if (!context) {
    throw new Error('This browser cannot draw to a 2D canvas');
  }

  context.resetTransform();
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';

  return context;
}
