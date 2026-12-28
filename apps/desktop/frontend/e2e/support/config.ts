export const stepPauseMs = Number.parseInt(process.env.PIRLO_E2E_STEP_PAUSE_MS ?? '0', 10);

export const responseScreenshotPath = process.env.PIRLO_E2E_RESPONSE_SCREENSHOT ?? '';

export const docsScreenshotDir = process.env.PIRLO_DOCS_SCREENSHOT_DIR ?? '';

export const readmeScreenshotPath = process.env.PIRLO_README_SCREENSHOT ?? '';

export const aboutScreenshotDir = process.env.PIRLO_ABOUT_SCREENSHOT_DIR ?? '';

export const DOCS_VIEWPORT = { width: 1200, height: 780 };

export const DOCS_CROP_PADDING = 26;
