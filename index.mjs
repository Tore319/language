const preference = 'tore319_language';

function language(value) {
  return value === 'es' || value === 'en' ? value : undefined;
}

export function saveLanguage(browser, value) {
  if (!language(value)) return;
  const secure = browser.location.protocol === 'https:' ? '; Secure' : '';
  try {
    browser.document.cookie = preference + '=' + value + '; Path=/; Max-Age=31536000; SameSite=Lax' + secure;
  } catch {
    // The preference still works for the current page if cookies are disabled.
  }
}

export function resolveLanguage(browser) {
  const explicit = language(new URL(browser.location.href).searchParams.get('lang'));
  if (explicit) {
    saveLanguage(browser, explicit);
    return explicit;
  }
  try {
    const entry = browser.document.cookie.split('; ').find(item => item.startsWith(preference + '='));
    return language(entry?.slice(preference.length + 1)) ?? 'es';
  } catch {
    return 'es';
  }
}

export function withLanguage(href, value) {
  const url = new URL(href);
  url.searchParams.set('lang', value);
  return url.href;
}
