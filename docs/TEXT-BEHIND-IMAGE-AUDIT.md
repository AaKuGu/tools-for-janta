# Text Behind Image V1 Audit Notes

## Model

- Library: `@mediapipe/tasks-vision` 1.4.0
- Library license: Apache-2.0
- Model: `selfie_segmenter/float16/latest/selfie_segmenter.tflite`
- Model asset size: 249,537 bytes in this installation
- Model source: Google MediaPipe public model assets
- Model weights should be treated as a separate license review item. The media assets are distributed through Google's MediaPipe model repository; verify the model's applicable terms before commercial redistribution.
- The model is optimized for human/selfie foreground segmentation. It is not a universal subject segmenter.

## Supported categories

- Best: single-person and selfie portraits
- Secondary: other human subjects and full-body human forms
- Not guaranteed: animals, vehicles, products, buildings, complex backgrounds, fine hair detail, low-light scenes, or subjects whose colors closely match the background

The interface must not imply universal subject detection.

## Fonts

The five creator font packages use the SIL Open Font License 1.1:

- Anton
- Bebas Neue
- Montserrat
- Poppins
- Oswald

Font CSS and package assets are bundled locally through Fontsource. Export waits for `document.fonts.ready` before rendering.

## Privacy

User images are loaded with `URL.createObjectURL`, processed locally in a Web Worker, and never uploaded by the application. The model and WASM assets are self-hosted under `public/models`.

## Browser support

Automated verification passes in Chromium, Firefox, and WebKit across 320x568 through 1920x1080 responsive viewports. A WebKit-specific fallback runs MediaPipe on the main thread if the worker reports a document-global incompatibility. Chromium and Firefox use the worker fast path.

The 27-test suite covers responsive layouts, invalid uploads, sample loading, segmentation, text controls, zoom, undo/redo/reset, and PNG export. It verifies the exported PNG is 1200x800 for the bundled 1200x800 sample.

Mobile sizes were Playwright emulated viewports, not physical-device tests.
