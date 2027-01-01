import type { L } from '@/lib/locale';

/**
 * Customer hotels, confirmed by the client (2026-12-31).
 *
 * To add a photo: put `<photo>.webp` (1600 px wide) and `<photo>-800.webp` in
 * public/assets/images/hotels/ and set `photo` (plus `pos`, a CSS object-position).
 * Hotels without a photo show their logo in the viewer. Use only photos we are
 * licensed to publish, and add any required credit to PHOTO_CREDITS below.
 */
export type City = 'makkah' | 'jeddah' | 'riyadh' | 'khobar';

export type Customer = {
	id: string;
	name: L;
	city: City;
	/** File in /assets/images/clients/ */
	logo: string;
	/** Logo height in px, tuned by eye so the wall looks even. */
	h: number;
	/** Logo is very light and needs a darker grey on the wall. */
	pale?: boolean;
	photo?: string;
	pos?: string;
};

export const CITIES: { id: City; name: L }[] = [
	{ id: 'makkah', name: { en: 'Makkah', ar: 'مكة المكرمة' } },
	{ id: 'jeddah', name: { en: 'Jeddah', ar: 'جدة' } },
	{ id: 'riyadh', name: { en: 'Riyadh', ar: 'الرياض' } },
	{ id: 'khobar', name: { en: 'Al Khobar', ar: 'الخبر' } },
];

export const CUSTOMERS: Customer[] = [
	{ id: 'address', name: { en: 'Address Jabal Omar', ar: 'العنوان جبل عمر' }, city: 'makkah', logo: 'address-jabal-omar-makkah.svg', h: 40, photo: 'address', pos: '50% 40%' },
	{ id: 'hilton-suites', name: { en: 'Hilton Suites Jabal Omar', ar: 'أجنحة هيلتون جبل عمر' }, city: 'makkah', logo: 'hilton-suites.webp', h: 74, photo: 'hilton-suites', pos: '52% 100%' },
	{ id: 'makkah-towers', name: { en: 'Makkah Hotel & Towers', ar: 'فندق وأبراج مكة' }, city: 'makkah', logo: 'makkah-header-logo.webp', h: 104, pale: true, photo: 'makkah-towers' },
	{ id: 'conrad', name: { en: 'Conrad Jabal Omar', ar: 'كونراد جبل عمر' }, city: 'makkah', logo: 'conrad.svg', h: 38, pale: true, photo: 'conrad', pos: '50% 18%' },
	{ id: 'anjum', name: { en: 'Anjum Hotel', ar: 'فندق أنجم' }, city: 'makkah', logo: 'anjum-hotel.svg', h: 100, photo: 'anjum', pos: '46% 50%' },
	{ id: 'hilton-convention', name: { en: 'Hilton & Convention Jabal Omar', ar: 'هيلتون ومركز المؤتمرات جبل عمر' }, city: 'makkah', logo: 'hilton-convention.webp', h: 112 },
	{ id: 'hyatt', name: { en: 'Hyatt Regency Jabal Omar', ar: 'حياة ريجنسي جبل عمر' }, city: 'makkah', logo: 'hyatt.svg', h: 42 },
	{ id: 'marriott', name: { en: 'Marriott Jabal Omar', ar: 'ماريوت جبل عمر' }, city: 'makkah', logo: 'marriott.svg', h: 52 },
	{ id: 'doubletree', name: { en: 'DoubleTree by Hilton Jabal Omar', ar: 'دبل تري من هيلتون جبل عمر' }, city: 'makkah', logo: 'doubletree.svg', h: 82 },
	{ id: 'jumeirah', name: { en: 'Jumeirah Jabal Omar', ar: 'جميرا جبل عمر' }, city: 'makkah', logo: 'jumeirah.webp', h: 28 },
	{ id: 'rotana', name: { en: 'Rotana Jabal Omar', ar: 'روتانا جبل عمر' }, city: 'makkah', logo: 'rotana.svg', h: 56 },
	{ id: 'sofitel', name: { en: 'Sofitel Jabal Omar', ar: 'سوفيتيل جبل عمر' }, city: 'makkah', logo: 'sofitel.svg', h: 30 },
	{ id: 'sheraton', name: { en: 'Sheraton Jabal Al Kaaba', ar: 'شيراتون جبل الكعبة' }, city: 'makkah', logo: 'sheraton.webp', h: 86 },
	{ id: 'al-dana', name: { en: 'M Hotel Al Dana by Millennium', ar: 'إم فندق الدانة من ميلينيوم' }, city: 'makkah', logo: 'millennium.webp', h: 34 },
	{ id: 'holiday-inn', name: { en: 'Holiday Inn Al Aziziah', ar: 'هوليداي إن العزيزية' }, city: 'makkah', logo: 'holiday-inn.svg', h: 96 },
	{ id: 'clarion', name: { en: 'Clarion Hotel Jeddah Airport', ar: 'كلاريون مطار جدة' }, city: 'jeddah', logo: 'clarion.svg', h: 80 },
	{ id: 'comfort-king-road', name: { en: 'Comfort Inn Hotel King Road', ar: 'كمفورت إن طريق الملك' }, city: 'jeddah', logo: 'comfort-inn-king-road.svg', h: 90 },
	{ id: 'assila', name: { en: 'Assila, a Luxury Collection Hotel', ar: 'فندق أصيلة، أحد فنادق لاكشيري كوليكشن' }, city: 'jeddah', logo: 'luxury-collection.webp', h: 72 },
	{ id: 'comfort-olaya', name: { en: 'Comfort Inn Hotel Olaya', ar: 'كمفورت إن العليا' }, city: 'riyadh', logo: 'comfort-inn-al-olaya.svg', h: 90 },
	{ id: 'andorra', name: { en: 'Andorra Village', ar: 'أندورا فيليج' }, city: 'riyadh', logo: 'andorra-village.webp', h: 70, pale: true },
	{ id: 'hilton-garden-inn', name: { en: 'Hilton Garden Inn Al Khobar', ar: 'هيلتون جاردن إن الخبر' }, city: 'khobar', logo: 'hilton-garden-inn.svg', h: 54 },
];

/** Shown in the footer. The Conrad and Anjum licence (CC BY-SA 4.0) requires it. */
export const PHOTO_CREDITS =
	'Ishan and Sikiru Salami (Unsplash). Fahad Puthawala, Maddy and others (Pexels). Conrad and Anjum: King Eliot, ' +
	'<a href="https://commons.wikimedia.org/wiki/File:Conrad_Hotel_Makkah_1.jpg">Conrad</a>, ' +
	'<a href="https://commons.wikimedia.org/wiki/File:Anjum_Hotel_Makkah_1.jpg">Anjum</a>, ' +
	'<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, resized and cropped.';
