// Zriz does not export its export code, so match the file that Zriz itself imports later
const renderers = import.meta.glob(
  '/node_modules/@zriz/core/dist/dom/render.js'
);

export function preloadPhotoCode() {
  // Zriz repeats a failed import on use and reports the error there
  void Promise.allSettled([
    import('@zriz/core/dom/image'),
    ...Object.values(renderers).map((load) => load())
  ]);
}
