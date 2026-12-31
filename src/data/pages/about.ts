import type { L } from '@/lib/locale';

/** About page copy. */
export const ABOUT = {
	title: { en: 'About *ALOFOQ CCTS*', ar: 'عن شركة *الأفق* للاتصالات' } satisfies L,
	subtitle: {
		en: 'A Jeddah-based telecommunications company, delivering integrated communications solutions since 1990.',
		ar: 'شركة اتصالات مقرها جدة، تقدم حلول اتصالات متكاملة منذ عام 1990.',
	} satisfies L,
	deliveryTitle: { en: 'How we *deliver*', ar: 'كيف *ننفذ*' } satisfies L,
	deliveryBody: {
		en: 'Every solution moves through a structured path — the same phases documented in our company profile — so nothing is left to chance between requirement and handover.',
		ar: 'يمر كل حل عبر مسار منظم — المراحل نفسها الموثقة في ملف الشركة — حتى لا يُترك شيء للصدفة بين المتطلب والتسليم.',
	} satisfies L,
	commitmentTitle: { en: 'Our *commitment* to customers', ar: '*التزامنا* تجاه عملائنا' } satisfies L,
	commitmentBody: {
		en: 'Building strong relationships with customers through understanding their needs and giving them individual attention is a priority for everyone in our organisation. Quality of service forms a substantial part of how we work with clients — and our capability to provide complete turnkey solutions, with great emphasis on after-sales support, is what our customers remember.',
		ar: 'بناء علاقات قوية مع العملاء عبر فهم احتياجاتهم ومنحهم عناية فردية — أولوية لدى جميع أفراد المؤسسة. وتشكل جودة الخدمة جزءًا كبيرًا من طريقة عملنا مع العملاء، وقدرتنا على تقديم حلول شاملة مع تركيز كبير على دعم ما بعد البيع هي ما يميزنا.',
	} satisfies L,
} as const;