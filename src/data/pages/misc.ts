import type { L } from '@/lib/locale';

/** Solutions index page. */
export const SOLUTIONS_INDEX = {
	title: { en: '*Solutions* & products', ar: '*الحلول* والمنتجات' } satisfies L,
	subtitle: {
		en: 'Communications technology for enterprises and hotels — supplied, integrated, and supported by ALOFOQ.',
		ar: 'تقنيات اتصال للمؤسسات والفنادق — توريد وتركيب ودعم من شركة الأفق.',
	} satisfies L,
	ctaBody: {
		en: 'Not sure which combination fits your site? Tell us about your environment and we will advise.',
		ar: 'لست متأكدًا من المزيج المناسب لموقعك؟ أخبرنا عن بيئتك وسنقدم لك النصح.',
	} satisfies L,
} as const;

/** Services & support page. */
export const SERVICES_PAGE = {
	title: { en: 'Services & *support*', ar: 'الخدمات *والدعم*' } satisfies L,
	subtitle: {
		en: 'From the first requirement workshop to after-sales care — one team responsible for the whole lifecycle.',
		ar: 'من أول ورشة متطلبات إلى دعم ما بعد البيع — فريق واحد مسؤول عن دورة الحياة كاملة.',
	} satisfies L,
	lifecycleTitle: { en: 'The *delivery* lifecycle', ar: 'دورة حياة *التنفيذ*' } satisfies L,
	lifecycleBody: {
		en: 'Every project moves through these documented phases, with engineering supervision at each step.',
		ar: 'يمر كل مشروع عبر هذه المراحل الموثقة، مع إشراف هندسي في كل خطوة.',
	} satisfies L,
	catalogueTitle: { en: 'What we do *for you*', ar: 'ما نقدمه *لك*' } satisfies L,
	commitmentsTitle: { en: '*Support* that outlasts the project', ar: '*دعم* يدوم بعد المشروع' } satisfies L,
	commitmentsBody: {
		en: 'Our customer-support philosophy, in the company’s own words: quality service, individual attention, and complete turnkey delivery with great emphasis on after-sales support.',
		ar: 'فلسفتنا في دعم العملاء، بكلمات الشركة نفسها: جودة الخدمة، والعناية الفردية، والتسليم الشامل مع تركيز كبير على دعم ما بعد البيع.',
	} satisfies L,
} as const;

/** Customers page. */
export const CUSTOMERS_PAGE = {
	title: { en: 'Our *customers*', ar: 'عملاؤنا' } satisfies L,
	subtitle: {
		en: 'A selection of the hotels and organisations served through ALOFOQ projects across the Kingdom.',
		ar: 'مجموعة من الفنادق والمؤسسات التي خدمتها مشاريع الأفق في مختلف مناطق المملكة.',
	} satisfies L,
} as const;