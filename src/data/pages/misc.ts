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
	heroAlt: { en: 'Server room with equipment cabinets beside a wall of phone line distribution frames', ar: 'غرفة خوادم فيها خزائن أجهزة بجانب جدار من لوحات توزيع خطوط الهاتف' } satisfies L,
	workTitle: { en: 'Our work *on site*', ar: 'أعمالنا *في الموقع*' } satisfies L,
	/** The client's own project photos, in images/services/work-*.webp, in the order of a project. */
	work: [
		{ photo: 'boxes', text: { en: 'Mitel equipment delivered to site', ar: 'وصول أجهزة Mitel إلى الموقع' } },
		{ photo: 'rack', text: { en: 'Servers and analogue gateways mounted in the rack', ar: 'خوادم وبوابات تناظرية مثبّتة في الخزانة' } },
		{ photo: 'underfloor', text: { en: 'Cable runs under the raised floor', ar: 'مسارات الكابلات تحت الأرضية المرتفعة' } },
		{ photo: 'gateways', text: { en: 'Gateway lines cabled and tied', ar: 'خطوط البوابات موصولة ومرتّبة' } },
		{ photo: 'frame', text: { en: 'Phone lines labelled on the distribution frame', ar: 'خطوط الهاتف مرقّمة على لوحة التوزيع' } },
		{ photo: 'live', text: { en: 'Gateways powered up and running', ar: 'البوابات قيد التشغيل' } },
		{ photo: 'cabinets', text: { en: 'Finished cabinets', ar: 'الخزائن بعد الانتهاء' } },
		{ photo: 'desks', text: { en: 'Operator consoles on the desks', ar: 'أجهزة موظفي البدالة على المكاتب' } },
	] satisfies { photo: string; text: L }[],
	/** Labels of the animated cabinet (RackDemo.astro). */
	rack: {
		alt: {
			en: 'Drawing of a data centre: a new cabinet with a patch panel, network switch, Mitel MiVoice Business, analogue gateway and application server, cabled to your existing network and to the phone on a desk.',
			ar: 'رسم لمركز بيانات: خزانة جديدة فيها لوحة توصيل ومحوّل شبكة ونظام Mitel MiVoice Business وبوابة تناظرية وخادم تطبيقات، موصولة بشبكتك الحالية وبالهاتف على المكتب.',
		},
		patch: { en: 'Patch panel', ar: 'لوحة التوصيل' },
		switch: { en: 'Switch', ar: 'محوّل الشبكة' },
		pbx: { en: 'MiVoice Business', ar: 'MiVoice Business' },
		gateway: { en: 'AG4124 gateway', ar: 'بوابة AG4124' },
		server: { en: 'App server', ar: 'خادم التطبيقات' },
		existing: { en: 'Your network', ar: 'شبكتك الحالية' },
		team: { en: 'Your team', ar: 'فريقك' },
		pause: { en: 'Pause', ar: 'إيقاف مؤقت' },
		play: { en: 'Play', ar: 'تشغيل' },
	} satisfies Record<string, L>,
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