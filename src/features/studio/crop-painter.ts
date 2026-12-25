import type { Cropper } from '@zriz/core';
import { imageOf } from '@zriz/core/dom';

// halve each layer to reduce aliasing on small avatars
const LAYER_SIZES = [512, 256, 128, 64];

export class CropPainter {
  readonly #avatars = new Set<HTMLCanvasElement>();
  #layers: Array<HTMLCanvasElement> = [];
  #preview: ImageBitmap | null = null;
  #halves: Array<HTMLCanvasElement> = [];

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

    // draw the preview bitmap in source coordinates because the crop plan uses source pixels
    const scale = base.width / plan.width;
    const [a, b, c, d, e, f] = plan.forward;
    const previewScale =
      (Math.hypot(a, b) * scale * image.width) / image.preview.width;

    context.setTransform(
      a * scale,
      b * scale,
      c * scale,
      d * scale,
      e * scale,
      f * scale
    );
    context.drawImage(
      this.#sourceFor(image.preview, previewScale),
      0,
      0,
      image.width,
      image.height
    );

    let previous = base;

    for (const layer of rest) {
      prepare(layer).drawImage(previous, 0, 0, layer.width, layer.height);
      previous = layer;
    }

    for (const avatar of this.#avatars) {
      this.#copyTo(avatar);
    }
  }

  // draw from a halved copy because low-quality smoothing skips pixels below half size
  #sourceFor(preview: ImageBitmap, previewScale: number) {
    if (this.#preview !== preview) {
      this.#preview = preview;
      this.#halves = createHalves(preview);
    }

    const steps = Math.floor(Math.log2(1 / previewScale) + 1e-6);

    return this.#halves[Math.min(steps, this.#halves.length) - 1] ?? preview;
  }

  #copyTo(avatar: HTMLCanvasElement) {
    if (this.#layers.length === 0) {
      return;
    }

    const layer =
      this.#layers.filter(({ width }) => width >= avatar.width).at(-1) ??
      this.#layers[0];

    const context = prepare(avatar);

    // small avatars alias with low quality, and small layers are cheap to smooth
    if (layer.width < LAYER_SIZES[0]) {
      context.imageSmoothingQuality = 'high';
    }

    context.drawImage(layer, 0, 0, avatar.width, avatar.height);
  }
}

function createLayer(size: number) {
  const canvas = document.createElement('canvas');

  canvas.width = size;
  canvas.height = size;

  return canvas;
}

function createHalves(preview: ImageBitmap) {
  const halves: Array<HTMLCanvasElement> = [];
  let previous: ImageBitmap | HTMLCanvasElement = preview;

  while (Math.min(previous.width, previous.height) > LAYER_SIZES[0]) {
    const half = document.createElement('canvas');

    half.width = Math.ceil(previous.width / 2);
    half.height = Math.ceil(previous.height / 2);
    prepare(half).drawImage(previous, 0, 0, half.width, half.height);
    halves.push(half);
    previous = half;
  }

  return halves;
}

function prepare(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');

  if (!context) {
    throw new Error('This browser cannot draw to a 2D canvas');
  }

  context.resetTransform();
  context.clearRect(0, 0, canvas.width, canvas.height);
  // higher qualities are slow when the browser draws a canvas without GPU
  context.imageSmoothingQuality = 'low';

  return context;
}
