import type { L } from '@/lib/locale';

/** Shared interface strings (navigation, footer, buttons, statuses). */
export const UI = {
	skipToContent: { en: 'Skip to content', ar: 'الانتقال إلى المحتوى' } satisfies L,
	menu: { en: 'Menu', ar: 'القائمة' } satisfies L,
	close: { en: 'Close', ar: 'إغلاق' } satisfies L,
	home: { en: 'Home', ar: 'الرئيسية' } satisfies L,
	learnMore: { en: 'Learn more', ar: 'اعرف المزيد' } satisfies L,
	requestConsultation: { en: 'Request a consultation', ar: 'اطلب استشارة' } satisfies L,
	exploreSolutions: { en: 'Explore our solutions', ar: 'استكشف حلولنا' } satisfies L,
	contactUs: { en: 'Contact us', ar: 'اتصل بنا' } satisfies L,
	viewAll: { en: 'View all', ar: 'عرض الكل' } satisfies L,
	callUs: { en: 'Call us', ar: 'اتصل بنا' } satisfies L,
	footerBlurb: {
		en: 'ALOFOQ CCTS — a Saudi supplier of telecommunications and communications solutions since 1990. Engineering, supply, installation, and support for enterprise and hospitality environments.',
		ar: 'شركة الأفق للاتصالات — مورد سعودي لحلول الاتصالات منذ عام 1990. هندسة وتوريد وتركيب ودعم لبيئات الأعمال والقطاع الفندقي.',
	} satisfies L,
	quickLinks: { en: 'Quick links', ar: 'روابط سريعة' } satisfies L,
	ourSolutions: { en: 'Our solutions', ar: 'حلولنا' } satisfies L,
	getInTouch: { en: 'Get in touch', ar: 'تواصل معنا' } satisfies L,
	copyright: { en: 'All rights reserved.', ar: 'جميع الحقوق محفوظة.' } satisfies L,
	trademarkNote: {
		en: 'Mitel and the Mitel logo are trademarks of their respective owner. ALOFOQ CCTS is an authorised Mitel partner.',
		ar: 'Mitel وشعار Mitel علامات تجارية مملوكة لمالكيها. شركة الأفق للاتصالات شريك معتمد لدى Mitel.',
	} satisfies L,
	notFound: {
		title: { en: 'Page not found', ar: 'الصفحة غير موجودة' } satisfies L,
		message: {
			en: 'The page you are looking for doesn’t exist or has been moved.',
			ar: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
		} satisfies L,
	},
} as const;