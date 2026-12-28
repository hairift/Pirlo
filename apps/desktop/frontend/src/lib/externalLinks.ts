export function openExternalURL(url: string) {
  if (window.runtime?.BrowserOpenURL) {
    window.runtime.BrowserOpenURL(url);
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

export const PIRLO_DOCS_URL = 'https://github.com/hairift/Pirlo/blob/main/docs/PANDUAN.md';

export const PIRLO_BOOSTY_URL = 'https://github.com/hairift/Pirlo';

export const PIRLO_BUG_REPORT_URL = 'https://github.com/hairift/Pirlo/issues/new?template=bug_report.yml';

export const PIRLO_DISCUSSIONS_URL = 'https://github.com/hairift/Pirlo/discussions';

export const PIRLO_TIP_URL = PIRLO_DOCS_URL;

export function pirloDocsURL(query = '') {
  const text = query.trim();
  return text ? `${PIRLO_DOCS_URL}?q=${encodeURIComponent(text)}` : PIRLO_DOCS_URL;
}
