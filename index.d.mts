export type Language = 'es' | 'en';
export function saveLanguage(browser: Window, value: Language): void;
export function resolveLanguage(browser: Window): Language;
export function withLanguage(href: string, value: Language): string;
