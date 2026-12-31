import type { L } from '@/lib/locale';

/** Hospitality industry page. */
export const HOSPITALITY = {
	title: { en: '*Hospitality* communications, end to end', ar: 'اتصالات *الضيافة* من البداية إلى النهاية' } satisfies L,
	subtitle: {
		en: 'Hotels run on communication: the front desk, guestrooms, billing, and guest services. ALOFOQ supplies, installs, and supports the systems that keep them working — with more than three decades of hospitality project experience in the Kingdom.',
		ar: 'تعتمد الفنادق على الاتصال: المكاتب الأمامية، وغرف النزلاء، والفوترة، وخدمات النزلاء. توفر الأفق وتركب وتدعم الأنظمة التي تعتمد عليها الفنادق يوميًا، بخبرة تجاوزت ثلاثة عقود في مشاريع الضيافة في المملكة.',
	} satisfies L,
	journeyTitle: { en: 'The *guest communication* cycle', ar: 'دورة *اتصال النزيل*' } satisfies L,
	journeySubtitle: {
		en: 'How documented ALOFOQ solutions map to the moments that matter in a hotel.',
		ar: 'كيف تترجم حلول الأفق الموثقة إلى لحظات مهمة في الفندق.',
	} satisfies L,
	journey: [
		{
			step: { en: 'Arrival & front desk', ar: 'الوصول والمكتب الأمامي' } satisfies L,
			body: {
				en: 'Operator positions, call handling, and management systems for the front office and hotel operations.',
				ar: 'مواقع المشغلين وإدارة المكالمات وأنظمة الإدارة للمكاتب الأمامية وعمليات الفندق.',
			} satisfies L,
			solution: { en: 'Mitel enterprise communications', ar: 'اتصالات Mitel للمؤسسات' } satisfies L,
		},
		{
			step: { en: 'In the guestroom', ar: 'داخل غرفة النزيل' } satisfies L,
			body: {
				en: 'A reliable analogue telephone at the bedside and desk — simple for guests, durable for housekeeping and engineering.',
				ar: 'هاتف تناظري موثوق بجانب السرير والمكتب — بسيط للنزيل، ومتين لتشغيل الفندق.',
			} satisfies L,
			solution: { en: 'TeleMatrix hospitality telephones', ar: 'هواتف TeleMatrix للضيافة' } satisfies L,
		},
		{
			step: { en: 'Messages & wake-up calls', ar: 'الرسائل وتنبيهات الاستيقاظ' } satisfies L,
			body: {
				en: 'Guest voice mail and scheduled wake-up calls, operated through the hotel’s telephone system.',
				ar: 'البريد الصوتي للنزيل وتنبيهات الاستيقاظ المجدولة، تعمل عبر نظام هاتف الفندق.',
			} satisfies L,
			solution: { en: 'TigerTMS innLine', ar: 'TigerTMS innLine' } satisfies L,
		},
		{
			step: { en: 'Billing & checkout', ar: 'الفوترة والمغادرة' } satisfies L,
			body: {
				en: 'Call charges recorded from guest rooms and distributed accurately into the hotel billing process.',
				ar: 'تسجيل رسوم المكالمات الصادرة من غرف النزلاء وتوزيعها بدقة في عملية فوترة الفندق.',
			} satisfies L,
			solution: { en: 'TigerTMS iCharge', ar: 'TigerTMS iCharge' } satisfies L,
		},
	] as { step: L; body: L; solution: L }[],
	productsTitle: { en: 'Products for the *hospitality* environment', ar: 'منتجات لبيئة *الضيافة*' } satisfies L,
	ctaBody: {
		en: 'Tell us about your property — we will map the right combination of telephony, software, and support to it.',
		ar: 'أخبرنا عن منشأتك، وسنقترح مزيجًا مناسبًا من الهاتف والبرمجيات والدعم يناسبها.',
	} satisfies L,
} as const;

/** Enterprise industry page. */
export const ENTERPRISE = {
	title: { en: 'Enterprise communications that *scale with your business*', ar: 'اتصالات مؤسسية *تتوسع مع نشاطك*' } satisfies L,
	subtitle: {
		en: 'From a single branch to multi-site operations: ALOFOQ designs, supplies, and supports business telephony, contact centre capability, conferencing, and collaboration tools — centred on Mitel enterprise solutions.',
		ar: 'من فرع واحد إلى عمليات متعددة المواقع: تصمم الأفق وتوريد وتدعم الهاتف المؤسسي، وقدرات مراكز الاتصال، والمؤتمرات، وأدوات العمل الجماعي — بتركيز على حلول Mitel للمؤسسات.',
	} satisfies L,
	pointsTitle: { en: 'What we deliver *for enterprises*', ar: 'ما نقدمه *للمؤسسات*' } satisfies L,
	points: [
		{ en: 'Business telephony on Mitel MiVoice Business', ar: 'الهاتف المؤسسي على Mitel MiVoice Business' } satisfies L,
		{ en: 'IP, analogue, and hybrid migration paths', ar: 'مسارات الانتقال نحو الهاتف الشبكي والهجين' } satisfies L,
		{ en: 'Contact centre and call recording capability', ar: 'قدرات مراكز الاتصال وتسجيل المكالمات' } satisfies L,
		{ en: 'SIP trunking to the public network', ar: 'ربط SIP بالشبكة العامة' } satisfies L,
		{ en: 'Call accounting, live dashboards, and emergency alerting on existing PBX infrastructure', ar: 'فوترة المكالمات واللوحات اللحظية وتنبيهات الطوارئ على أنظمة PBX القائمة' } satisfies L,
		{ en: 'Conferencing and collaboration tools', ar: 'أدوات المؤتمرات والعمل الجماعي' } satisfies L,
		{ en: 'Engineering, installation, training, and after-sales support', ar: 'الهندسة والتركيب والتدريب ودعم ما بعد البيع' } satisfies L,
	] as L[],
} as const;