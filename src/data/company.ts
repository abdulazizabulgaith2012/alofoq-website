import type { L } from '@/lib/locale';

/** Company narrative content — sourced from the official company profile. */

export const STORY: L[] = [
	{
		en: 'ALOFOQ CCTS is a local supplier of telecommunications solutions, established and registered in Jeddah, Kingdom of Saudi Arabia, in 1990. The company is a private establishment specialising in the design, implementation, and support of communications and software solutions.',
		ar: 'شركة الأفق للاتصالات مورد محلي لحلول الاتصالات، تأسست وسُجّلت في جدة بالمملكة العربية السعودية عام 1990. وهي مؤسسة متخصصة في تصميم وتنفيذ ودعم حلول الاتصالات والبرمجيات.',
	},
	{
		en: 'ALOFOQ provides fully integrated telecommunication solution packages designed to fit each customer’s individual requirements. These solutions are delivered through a structured process that includes system engineering, design, supply, installation, supervision, testing, and commissioning.',
		ar: 'تقدم الشركة حزم حلول اتصالات متكاملة مصممة لتلبية متطلبات كل عميل على حدة، وتُنفَّذ عبر منهجية تشمل هندسة الأنظمة، والتصميم، والتوريد، والتركيب، والإشراف، والاختبار، والتشغيل.',
	},
	{
		en: 'Experience accumulated over more than three decades gives the company the ability to apply available technologies to the everyday telecommunications needs of organisations across the Kingdom — with particular depth in hospitality and enterprise environments.',
		ar: 'وخبرتها المتراكمة عبر أكثر من ثلاثة عقود مكّنتها من توظيف التقنيات المتاحة لخدمة احتياجات الاتصالات اليومية للمؤسسات في مختلف مناطق المملكة، مع تركيز خاص ببيئات الضيافة والمؤسسات.',
	},
];

export const MISSION: L = {
	en: 'To consolidate ALOFOQ’s position as a leading solutions supplier in telecommunications and software engineering, and to strengthen its strong reputation as a service-oriented company among existing and prospective customers. The company’s central challenge is meeting the demands of a continuously evolving industry and successfully implementing state-of-the-art technologies.',
	ar: 'تعزيز مكانة الشركة كمورد رائد للحلول في مجالي الاتصالات وهندسة البرمجيات، وترسيخ سمعتها القوية كشركة تهتم بالخدمات لدى عملائها الحاليين والمحتملين. وأبرز تحدياتها مواكبة متطلبات قطاع الاتصالات الذي يتطور باستمرار، وتطبيق أحدث التقنيات بنجاح.',
};

export type Value = { title: L; description: L; icon: string };

export const VALUES: Value[] = [
	{
		icon: 'users',
		title: { en: 'Professional & Experienced', ar: 'احترافية وخبرة' },
		description: {
			en: 'A team of specialists with years of hands-on experience across telecommunications projects.',
			ar: 'فريق من المتخصصين ذوي خبرة عملية طويلة في مشاريع الاتصالات.',
		},
	},
	{
		icon: 'cpu',
		title: { en: 'Innovation & Technology', ar: 'الابتكار والتقنية' },
		description: {
			en: 'Applying suitable, current technology to improve the effectiveness of every solution delivered.',
			ar: 'استخدام تقنيات مناسبة وحديثة لتحسين فعالية كل حل يتم تقديمه.',
		},
	},
	{
		icon: 'heart',
		title: { en: 'Best Service', ar: 'أفضل خدمة' },
		description: {
			en: 'A focus on customer satisfaction with a personal approach — individual attention is a company-wide priority.',
			ar: 'التركيز على رضا العملاء باقتراب شخصي؛ فكل عميل يستحق رعاية فردية.',
		},
	},
	{
		icon: 'target',
		title: { en: 'Measurable Results', ar: 'نتائج ملموسة' },
		description: {
			en: 'Solutions are judged by outcomes: systems that work, are adopted, and deliver clear value to the client.',
			ar: 'نقيس نجاح الحلول بما تحققه من نتائج واضحة للعميل.',
		},
	},
];

export type BusinessArea = { title: L; description: L; icon: string };

/** The four documented business areas from the company profile. */
export const BUSINESS_AREAS: BusinessArea[] = [
	{
		icon: 'network',
		title: { en: 'Wired Communications Networks', ar: 'شبكات الاتصالات السلكية' },
		description: {
			en: 'Enterprise communications and telephony networks, including a wide range of Mitel products.',
			ar: 'شبكات الاتصالات والهواتف المؤسساتية، وتشمل مجموعة واسعة من منتجات Mitel.',
		},
	},
	{
		icon: 'antenna',
		title: { en: 'Wireless Networks', ar: 'الشبكات اللاسلكية' },
		description: {
			en: 'Wireless networks incorporating microwave transmission systems, with documented references including Mini Link E, Mini Link Traffic Node, and Marconi Long Haul.',
			ar: 'شبكات لاسلكية تشمل أنظمة الإرسال بالموجات الدقيقة، مع مراجع موثقة مثل Mini Link E وMini Link Traffic Node وMarconi Long Haul.',
		},
	},
	{
		icon: 'video',
		title: { en: 'Video Conferencing Systems', ar: 'أنظمة مؤتمرات الفيديو' },
		description: {
			en: 'Videoconferencing solutions utilising Mitel video conferencing products.',
			ar: 'حلول مؤتمرات فيديو باستخدام منتجات Mitel.',
		},
	},
	{
		icon: 'code',
		title: { en: 'Software Solutions', ar: 'الحلول البرمجية' },
		description: {
			en: 'Software solutions related to the company’s communications systems and services.',
			ar: 'حلول برمجية مرتبطة بأنظمة الاتصالات والخدمات.',
		},
	},
];

/** Mitel Golden Partnership credential (profile page 9). */
export const CREDENTIAL = {
	title: {
		en: 'Mitel Golden Partner — Authorised',
		ar: 'شريك Mitel الذهبي — معتمد',
	} satisfies L,
	summary: {
		en: 'Mitel Networks Middle East FZ-LLC confirmed on 15 August 2024 (reference MNL-150824-2) that ALOFOQ CCTS holds a golden partnership in the Kingdom of Saudi Arabia and is an expert in Mitel hospitality solutions, with many successful projects over more than 15 years.',
		ar: 'أكدت Mitel Networks Middle East FZ-LLC بتاريخ 15 أغسطس 2024 (مرجع MNL-150824-2) أن شركة الأفق للاتصالات تحمل الشراكة الذهبية في المملكة العربية السعودية، وأن لها خبرة في حلول Mitel الخاصة بالقطاع الفندقي، مع عدد كبير من المشاريع الناجحة.',
	} satisfies L,
	image: '/assets/certifications/mitel-golden-partner-2024.jpg',
	imageAlt: {
		en: 'Mitel authorization letter confirming ALOFOQ CCTS golden partnership, dated 15 August 2024',
		ar: 'خطاب اعتماد من Mitel يؤكد الشراكة الذهبية لشركة الأفق للاتصالات بتاريخ 15 أغسطس 2024',
	} satisfies L,
};