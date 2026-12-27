import type { L } from '@/lib/locale';

/** Central company & site configuration. Update contact details here — they feed every page. */
export const SITE = {
	name: 'ALOFOQ CCTS',
	established: 1990,
	/** Canonical origin (single source for canonical/OG/JSON-LD). Currently the live
	 *  Vercel test deployment; switch to 'https://www.alofoqccts.com' together with
	 *  `site` in astro.config.mjs once the custom domain is purchased and pointed here. */
	url: 'https://alofoq-website1.vercel.app',
	defaultLocale: 'en' as const,
	tagline: {
		en: 'Telecommunications and communications solutions since 1990',
		ar: 'حلول الاتصالات والشبكات منذ عام 1990',
	} satisfies L,
} as const;

export const CONTACT = {
	email: 'waseem@alofoqccts.com',
	phoneMobile: '+966509262394',
	phoneMobileDisplay: '+966 50 926 2394',
	phoneOffice: '+966126836126',
	phoneOfficeDisplay: '+966 12 683 6126',
	address: {
		en: 'Al Ghafari Plaza, P.O. Box 53275, Jeddah, Kingdom of Saudi Arabia',
		ar: 'ص.ب 53275، Al Ghafari Plaza، جدة، المملكة العربية السعودية',
	} satisfies L,
	city: {
		en: 'Jeddah, Saudi Arabia',
		ar: 'جدة، المملكة العربية السعودية',
	} satisfies L,
};

export type NavChild = { label: L; href: string };
export type NavItem = { id: string; label: L; href?: string; children?: NavChild[] };

/** Header navigation. `href` omitted when the item only opens a dropdown. */
export const NAV: NavItem[] = [
	{ id: 'about', label: { en: 'About Us', ar: 'من نحن' }, href: '/about' },
	{
		id: 'solutions',
		label: { en: 'Solutions', ar: 'الحلول' },
		href: '/solutions',
		children: [
			{
				label: { en: 'Mitel Enterprise Communications', ar: 'اتصالات Mitel للمؤسسات' },
				href: '/solutions/mitel-enterprise-communications',
			},
			{
				label: { en: 'TigerTMS Hospitality Software', ar: 'برمجيات TigerTMS للضيافة' },
				href: '/solutions/tiger-tms-hospitality-software',
			},
			{
				label: { en: 'MeeraApps EVOA Voice Operations', ar: 'منصة MeeraApps EVOA لعمليات الصوت' },
				href: '/solutions/meeraapps-evoa-voice-operations',
			},
			{
				label: { en: 'TeleMatrix Hospitality Telephones', ar: 'هواتف TeleMatrix للضيافة' },
				href: '/solutions/telematrix-hospitality-telephones',
			},
			{
				label: { en: 'Video Conferencing Systems', ar: 'أنظمة مؤتمرات الفيديو' },
				href: '/solutions/video-conferencing',
			},
		],
	},
	{
		id: 'industries',
		label: { en: 'Industries', ar: 'القطاعات' },
		children: [
			{ label: { en: 'Hospitality', ar: 'الضيافة' }, href: '/industries/hospitality' },
			{ label: { en: 'Enterprise', ar: 'المؤسسات' }, href: '/industries/enterprise' },
		],
	},
	{ id: 'services', label: { en: 'Services', ar: 'الخدمات' }, href: '/services' },
	{ id: 'customers', label: { en: 'Customers', ar: 'عملاؤنا' }, href: '/customers' },
];