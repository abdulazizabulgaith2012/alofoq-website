import type { L } from '@/lib/locale';

/**
 * The support band on the home and about pages. Answers restate the company profile, section 6
 * (training, enquiries, after-sales service, individual attention). Do not add response times or
 * opening hours unless the company confirms them.
 */
export const SUPPORT = {
	title: { en: 'Support is *our strength*', ar: 'الدعم هو *مصدر قوتنا*' },
	lead: {
		en: 'Handover is where our support begins. We look after your system for as long as you use it, and individual attention is a priority for everyone in our company.',
		ar: 'عند التسليم يبدأ دعمنا. نعتني بنظامك طوال فترة استخدامه، والعناية بكل عميل أولوية لدى جميع أفراد شركتنا.',
	},
	call: { en: 'Call our team', ar: 'اتصل بفريقنا' },
	start: {
		title: { en: 'Handover', ar: 'التسليم' },
		text: { en: 'Your system is live and our support starts.', ar: 'نظامك يعمل، ودعمنا يبدأ.' },
	},
	/** What a customer says, and how the team answers. */
	moments: [
		{
			title: { en: '“Our new staff need training.”', ar: '«موظفونا الجدد يحتاجون إلى تدريب.»' },
			text: { en: 'We train new users so they feel confident with the system.', ar: 'ندرّب المستخدمين الجدد ليستخدموا النظام بثقة.' },
		},
		{
			title: { en: '“We have a question.”', ar: '«لدينا استفسار.»' },
			text: { en: 'You get a clear, helpful answer from people who know the system.', ar: 'تحصل على إجابة واضحة ومفيدة ممن يعرفون النظام.' },
		},
		{
			title: { en: '“Something isn’t working.”', ar: '«هناك شيء لا يعمل.»' },
			text: { en: 'Our after-sales team works with you to put it right.', ar: 'يعمل معك فريق ما بعد البيع لدينا حتى يُحل الأمر.' },
		},
		{
			title: { en: '“Our needs have changed.”', ar: '«تغيّرت احتياجاتنا.»' },
			text: { en: 'We listen first, then advise on what suits you now.', ar: 'نستمع إليك أولًا، ثم ننصحك بما يناسبك الآن.' },
		},
	],
} satisfies { title: L; lead: L; call: L; start: { title: L; text: L }; moments: { title: L; text: L }[] };
