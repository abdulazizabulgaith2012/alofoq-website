export type Locale = 'en' | 'ar';

/** A value available in both site languages. */
export type L<T = string> = { en: T; ar: T };

export const pick = <T,>(value: L<T>, locale: Locale): T => value[locale];

export type LocaleInfo = {
	locale: Locale;
	lang: string;
	dir: 'ltr' | 'rtl';
	/** true when the current URL is inside the /ar tree */
	isArabic: boolean;
	/** URL base for building links in the current locale ('' for EN, '/ar' for AR) */
	base: string;
	/** path of the same page in the other language */
	alternatePath: string;
};

/**
 * Derive locale info from the request pathname.
 * EN lives at the site root; AR lives under /ar (manual i18n routing).
 */
export function getLocaleInfo(pathname: string): LocaleInfo {
	const isArabic = pathname === '/ar' || pathname.startsWith('/ar/');
	const locale: Locale = isArabic ? 'ar' : 'en';
	const base = isArabic ? '/ar' : '';
	// Strip locale segment to get the canonical page path
	const canonical = isArabic ? pathname.replace(/^\/ar(?=\/|$)/, '') || '/' : pathname;
	// Build the alternate-language path for the same canonical page
	const alternatePath = isArabic ? canonical : `/ar${canonical === '/' ? '' : canonical}`;
	return { locale, lang: locale, dir: isArabic ? 'rtl' : 'ltr', isArabic, base, alternatePath };
}

/** Build a URL within the current locale, preserving the active language. */
export function localize(info: LocaleInfo, path: string): string {
	if (path.startsWith('http') || path.startsWith('#') || path.startsWith('mailto:') || path.startsWith('tel:')) {
		return path;
	}
	const clean = path.startsWith('/') ? path : `/${path}`;
	return info.isArabic ? `/ar${clean === '/' ? '' : clean}` : clean;
}