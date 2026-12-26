import type { L } from '@/lib/locale';

/** Homepage copy. */
export const HOME = {
	hero: {
		title: {
			en: 'Connecting businesses through trusted communication solutions',
			ar: 'نربط الأعمال بحلول اتصالات موثوقة',
		} satisfies L,
		// Phrase rendered in the royal-blue accent within `title` (two-tone headline).
		titleAccent: {
			en: 'trusted communication',
			ar: 'اتصالات موثوقة',
		} satisfies L,
		subtitle: {
			en: 'Since 1990, ALOFOQ CCTS has delivered telecommunications and communications solutions across Saudi Arabia — through engineering, implementation, and dedicated customer support.',
			ar: 'منذ عام 1990، تقدم شركة الأفق للاتصالات حلول اتصالات متكاملة في جميع أنحاء المملكة العربية السعودية، عبر الهندسة والتنفيذ ودعم العملاء المستمر.',
		} satisfies L,
	},
	trust: [
		{ icon: 'calendar', label: { en: 'Established 1990 — Jeddah, KSA', ar: 'تأسست عام 1990 — جدة، السعودية' } satisfies L },
		{ icon: 'award', label: { en: 'Mitel Golden Partner', ar: 'شريك Mitel الذهبي' } satisfies L },
		{ icon: 'hotel', label: { en: 'Hospitality & enterprise focus', ar: 'تركيز على الضيافة والمؤسسات' } satisfies L },
		{ icon: 'key', label: { en: 'Turnkey project delivery', ar: 'تسليم مشاريع متكاملة' } satisfies L },
	] as { icon: string; label: L }[],
	hospitality: {
		title: { en: 'Communications built for hotels', ar: 'اتصالات مصممة للفنادق' } satisfies L,
		body: {
			en: 'From guestroom telephones to billing, voicemail, and wake-up calls — we connect the systems hotels rely on every day, and support them long after handover.',
			ar: 'من هواتف غرف النزلاء إلى الفوترة والبريد الصوتي وتنبيهات الاستيقاظ — نربط الأنظمة التي تعتمد عليها الفنادق يوميًا، وندعمها أيضًا بعد التسليم.',
		} satisfies L,
		points: [
			{ en: 'Guestroom telephony', ar: 'هاتف غرف النزلاء' } satisfies L,
			{ en: 'Billing & charge distribution', ar: 'الفوترة وتوزيع الرسوم' } satisfies L,
			{ en: 'Voicemail & wake-up calls', ar: 'البريد الصوتي وتنبيهات الاستيقاظ' } satisfies L,
		] as L[],
	},
	lifecycleTitle: { en: 'One team, from engineering to commissioning', ar: 'فريق واحد، من الهندسة إلى التشغيل' } satisfies L,
	customersTitle: { en: 'Trusted by hotels and organisations across the Kingdom', ar: 'تثق بنا فنادق ومؤسسات في مختلف مناطق المملكة' } satisfies L,
	customersNote: {
		en: 'A selection of the organisations named in our documented project history.',
		ar: 'مجموعة من المؤسسات الواردة في سجل مشاريعنا الموثق.',
	} satisfies L,
	valuesTitle: { en: 'Why organisations choose ALOFOQ', ar: 'لماذا تختار المؤسسات الأفق' } satisfies L,
	cta: {
		title: { en: 'Let’s talk about your communication infrastructure', ar: 'لنناقش البنية الاتصالية لمؤسستك' } satisfies L,
		body: {
			en: 'Tell us about your project — our team will respond with practical options.',
			ar: 'أخبرنا عن مشروعك — وسيتواصل معك فريقنا بخيارات عملية.',
		} satisfies L,
	},
} as const;