import type { L } from '@/lib/locale';

/** Project-delivery lifecycle — the phases documented in the company profile. */
export type LifecycleStep = { n: number; title: L; description: L };

export const LIFECYCLE: LifecycleStep[] = [
	{
		n: 1,
		title: { en: 'System Engineering', ar: 'هندسة الأنظمة' },
		description: {
			en: 'Understanding the requirement and engineering the right communication architecture for it.',
			ar: 'فهم المتطلبات وتحديد الهندسة الاتصالية المناسبة لها.',
		},
	},
	{
		n: 2,
		title: { en: 'Design', ar: 'التصميم' },
		description: {
			en: 'Detailed solution design: devices, numbering, integration points, and capacity.',
			ar: 'تصميم تفصيلي للحل: الأجهزة والترقيم ونقاط التكامل والسعة.',
		},
	},
	{
		n: 3,
		title: { en: 'Supply', ar: 'التوريد' },
		description: {
			en: 'Sourcing and supplying the specified equipment and products.',
			ar: 'توفير وتوريد المعدات والمنتجات المحددة.',
		},
	},
	{
		n: 4,
		title: { en: 'Installation', ar: 'التركيب' },
		description: {
			en: 'Professional installation, integrated with the customer’s existing environment.',
			ar: 'تركيب احترافي متكامل مع البيئة القائمة لدى العميل.',
		},
	},
	{
		n: 5,
		title: { en: 'Supervision', ar: 'الإشراف' },
		description: {
			en: 'Engineering supervision throughout execution to keep quality on target.',
			ar: 'إشراف هندسي خلال التنفيذ للحفاظ على جودة التنفيذ.',
		},
	},
	{
		n: 6,
		title: { en: 'Testing', ar: 'الاختبار' },
		description: {
			en: 'System testing before handover, verifying every function against requirements.',
			ar: 'اختبار النظام قبل التسليم، والتحقق من كل وظيفة مقابل المتطلبات.',
		},
	},
	{
		n: 7,
		title: { en: 'Commissioning', ar: 'التشغيل' },
		description: {
			en: 'Commissioning and handover, with the solution live and the customer trained.',
			ar: 'التشغيل والتسليم، مع جاهزية النظام وتدريب العميل.',
		},
	},
];

/** The full service catalogue presented on the Services page. */
export type ServiceItem = { title: L; description: L; icon: string };

export const SERVICES: ServiceItem[] = [
	{
		icon: 'chat',
		title: { en: 'Consultation & Requirements', ar: 'الاستشارة وفهم المتطلبات' },
		description: {
			en: 'We start by understanding how your organisation communicates today — and what it needs to change.',
			ar: 'نبدأ بفهم الطريقة التي تتواصل بها مؤسستك اليوم، وما تحتاج إلى تغييره.',
		},
	},
	{
		icon: 'settings',
		title: { en: 'System Engineering', ar: 'هندسة الأنظمة' },
		description: {
			en: 'Engineering the communication architecture that fits your sites, sizes, and growth.',
			ar: 'هندسة البنية الاتصالية التي تناسب مواقعك وأحجامك ونموك.',
		},
	},
	{
		icon: 'pencil-ruler',
		title: { en: 'Solution Design', ar: 'تصميم الحلول' },
		description: {
			en: 'Clear, detailed designs covering devices, numbering, integration, and capacity.',
			ar: 'تصاميم واضحة ومفصلة تغطي الأجهزة والترقيم والتكامل والسعة.',
		},
	},
	{
		icon: 'package',
		title: { en: 'Equipment & Product Supply', ar: 'توريد المعدات والمنتجات' },
		description: {
			en: 'Supply of the specified equipment and products from the manufacturers we represent.',
			ar: 'توريد المعدات والمنتجات المحددة من المصنّعين الذين نمثلهم.',
		},
	},
	{
		icon: 'wrench',
		title: { en: 'Installation', ar: 'التركيب' },
		description: {
			en: 'Professional installation carried out by experienced engineers.',
			ar: 'تركيب احترافي ينفذه مهندسون ذوو خبرة.',
		},
	},
	{
		icon: 'network',
		title: { en: 'Network Integration', ar: 'ربط الشبكات' },
		description: {
			en: 'Integration of communication systems with your existing network and applications.',
			ar: 'ربط أنظمة الاتصالات مع شبكتك وتطبيقاتك القائمة.',
		},
	},
	{
		icon: 'eye',
		title: { en: 'Supervision', ar: 'الإشراف' },
		description: {
			en: 'Engineering supervision through execution, protecting quality and schedule.',
			ar: 'إشراف هندسي خلال التنفيذ للحفاظ على الجودة والجدول الزمني.',
		},
	},
	{
		icon: 'check',
		title: { en: 'Testing', ar: 'الاختبار' },
		description: {
			en: 'Structured testing against requirements before any handover.',
			ar: 'اختبارات منظمة مقابل المتطلبات قبل أي تسليم.',
		},
	},
	{
		icon: 'rocket',
		title: { en: 'Commissioning', ar: 'التشغيل' },
		description: {
			en: 'Bringing systems live and handing them over, fully documented.',
			ar: 'تشغيل الأنظمة وتسليمها مع التوثيق الكامل.',
		},
	},
	{
		icon: 'users',
		title: { en: 'User Training', ar: 'تدريب المستخدمين' },
		description: {
			en: 'Training new users so teams use the system confidently from day one.',
			ar: 'تدريب المستخدمين الجدد ليستخدموا النظام بثقة من اليوم الأول.',
		},
	},
	{
		icon: 'headset',
		title: { en: 'After-Sales Support', ar: 'دعم ما بعد البيع' },
		description: {
			en: 'Responsive after-sales service for the life of the system.',
			ar: 'خدمة ما بعد البيع المستجيبة طوال عمر النظام.',
		},
	},
];

/** Support commitments drawn from the company profile (Customer Support page). */
export const SUPPORT_COMMITMENTS: { title: L; description: L; icon: string }[] = [
	{
		icon: 'clock',
		title: { en: 'Responsive to Enquiries', ar: 'استجابة للاستفسارات' },
		description: {
			en: 'Helpful, informative answers to enquiries and requests from existing and prospective customers alike.',
			ar: 'إجابات مفيدة وواضحة على استفسارات وطلبات العملاء الحاليين والمحتملين.',
		},
	},
	{
		icon: 'heart',
		title: { en: 'Individual Attention', ar: 'عناية فردية' },
		description: {
			en: 'Strong customer relationships built on understanding needs — individual attention is a priority for everyone in the organisation.',
			ar: 'علاقات عملاء قوية مبنية على فهم الاحتياجات؛ فالعناية الفردية أولوية لدى جميع أفراد المؤسسة.',
		},
	},
	{
		icon: 'shield',
		title: { en: 'Strong After-Sales Service', ar: 'خدمة ما بعد البيع' },
		description: {
			en: 'Quality of service is central to how we work with clients — before, during, and after delivery.',
			ar: 'جودة الخدمة في صميم عملنا مع العملاء، قبل التسليم وأثناءه وبعده.',
		},
	},
	{
		icon: 'key',
		title: { en: 'Turnkey Delivery', ar: 'تسليم شامل' },
		description: {
			en: 'Complete turnkey solutions with great emphasis on after-sales support.',
			ar: 'حلول تسليم شامل مع تركيز كبير على دعم ما بعد البيع.',
		},
	},
];