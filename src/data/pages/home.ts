import type { L } from '@/lib/locale';

/** Homepage copy. */
export const HOME = {
	hero: {
		title: { en: '*Communications* engineering for the Kingdom *since 1990*', ar: 'هندسة *الاتصالات* في المملكة *منذ عام 1990*' },
		lead: {
			en: 'We design, install and support phone systems and hotel software across Saudi Arabia.',
			ar: 'نصمم ونركّب وندعم أنظمة الهاتف وبرمجيات الفنادق في مختلف مناطق المملكة.',
		},
		solutions: { en: 'See our solutions', ar: 'استكشف حلولنا' },
		photoAlt: {
			en: 'The twin towers of Address Jabal Omar Makkah above the city',
			ar: 'برجا فندق العنوان جبل عمر مكة فوق المدينة',
		},
		photoCaption: { en: 'Address Jabal Omar Makkah', ar: 'العنوان جبل عمر مكة' },
	},
	customersTitle: {
		en: 'Trusted by *hotels and organisations* across the Kingdom',
		ar: 'تثق بنا *فنادق ومؤسسات* في مختلف مناطق المملكة',
	},
	hotels: {
		title: { en: '*Twenty-one hotels* in four cities', ar: '*واحد وعشرون فندقًا* في أربع مدن' },
		lead: {
			en: 'Fifteen are in Makkah, and ten of those are in the Jabal Omar district beside the Grand Mosque.',
			ar: 'خمسة عشر منها في مكة المكرمة، عشرة منها في منطقة جبل عمر بجوار المسجد الحرام.',
		},
	},
	solutions: {
		title: { en: '*Solutions* we deliver', ar: '*الحلول* التي نقدمها' },
		choosePhone: { en: 'Choose a phone', ar: 'اختر هاتفًا' },
		mitelBody: {
			en: 'Business telephony for offices and hotels, from the main system to the phone on the desk.',
			ar: 'أنظمة هاتف للمكاتب والفنادق، من النظام الرئيسي إلى الهاتف على المكتب.',
		},
		mitelLink: { en: 'Explore Mitel', ar: 'تعرّف على حلول Mitel' },
		tigerBody: {
			en: 'One platform that links the systems a hotel already runs, so guest calls, charges and requests stay in step.',
			ar: 'منصة واحدة تربط الأنظمة التي يعمل بها الفندق، لتبقى مكالمات النزلاء ورسومهم وطلباتهم متزامنة.',
		},
		tigerLink: { en: 'Explore TigerTMS', ar: 'تعرّف على TigerTMS' },
		iLinkLabel: { en: 'iLink connects', ar: 'يربط iLink بين' },
	},
	/** Systems drawn in the iLink diagram. */
	systems: [
		{ en: 'Property management', ar: 'إدارة الفندق' },
		{ en: 'Phone system', ar: 'مقسم الهاتف' },
		{ en: 'Point of sale', ar: 'نقاط البيع' },
		{ en: 'Door locks', ar: 'أقفال الغرف' },
		{ en: 'Wi-Fi', ar: 'الواي فاي' },
		{ en: 'IPTV', ar: 'التلفزيون الشبكي' },
	] as L[],
	jabalOmar: {
		caption: { en: 'Jabal Omar, Makkah', ar: 'جبل عمر، مكة المكرمة' },
		alt: { en: 'Hotel towers in Jabal Omar, Makkah', ar: 'أبراج فندقية في جبل عمر بمكة المكرمة' },
	},
	makkahTowers: {
		caption: { en: 'Makkah Hotel & Towers', ar: 'فندق وأبراج مكة' },
		alt: { en: 'Courtyard of Makkah Hotel and Towers', ar: 'ساحة فندق وأبراج مكة' },
	},
	hospitality: {
		title: { en: 'Communications *built for hotels*', ar: 'اتصالات *مصممة للفنادق*' },
		body: {
			en: 'We connect the systems hotels rely on every day, and support them long after handover.',
			ar: 'نربط الأنظمة التي تعتمد عليها الفنادق يوميًا، وندعمها بعد التسليم.',
		},
		points: [
			{ en: 'Guestroom telephony', ar: 'هاتف غرف النزلاء' },
			{ en: 'Billing & charge distribution', ar: 'الفوترة وتوزيع الرسوم' },
			{ en: 'Voicemail & wake-up calls', ar: 'البريد الصوتي وتنبيهات الاستيقاظ' },
		] as L[],
		link: { en: 'Hospitality solutions', ar: 'حلول الضيافة' },
		phone: { en: 'TeleMatrix 3300 Series guestroom phone', ar: 'هاتف TeleMatrix 3300 لغرف النزلاء' },
	},
	lifecycleTitle: { en: '*One team*, from engineering to commissioning', ar: '*فريق واحد*، من الهندسة إلى التشغيل' },
	partner: {
		title: { en: 'Mitel *Golden Partner* in Saudi Arabia', ar: 'شريك Mitel *الذهبي* في المملكة العربية السعودية' },
		body: {
			en: 'Confirmed by Mitel Networks Middle East in August 2024, which recognised our expertise in hospitality systems and more than 15 years of projects.',
			ar: 'أكدت Mitel Networks Middle East الشراكة في أغسطس 2024، مشيرةً إلى خبرتنا في أنظمة الضيافة ومشاريعنا على مدى أكثر من 15 عامًا.',
		},
	},
	valuesTitle: { en: 'Why organisations choose *ALOFOQ*', ar: 'لماذا تختار المؤسسات *الأفق*' },
} as const;
