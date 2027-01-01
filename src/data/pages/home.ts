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
	},
	solutions: {
		title: { en: '*Solutions* we deliver', ar: '*الحلول* التي نقدمها' },
		choosePhone: { en: 'Choose a phone', ar: 'اختر هاتفًا' },
		/** Mitel 6900 range; facts from Mitel's datasheet (January 2026). */
		phones: [
			{ model: '6940w', text: { en: 'For executives: a 7-inch touchscreen, Wi-Fi and Bluetooth.', ar: 'للمديرين التنفيذيين: شاشة لمس 7 بوصات مع Wi-Fi وBluetooth.' } as L },
			{ model: '6930w', text: { en: 'For busy desks: a 4.3-inch colour screen, 12 programmable keys, Wi-Fi and Bluetooth.', ar: 'للمكاتب كثيرة المكالمات: شاشة ملونة 4.3 بوصة و12 زرًا قابلًا للبرمجة مع Wi-Fi وBluetooth.' } as L },
			{ model: '6920w', text: { en: 'For office teams: a 3.5-inch colour screen, 6 programmable keys, Wi-Fi and Bluetooth.', ar: 'لفرق العمل: شاشة ملونة 3.5 بوصة و6 أزرار قابلة للبرمجة مع Wi-Fi وBluetooth.' } as L },
			{ model: '6910', text: { en: 'For everyday calls: a clear 3.4-inch screen and 8 programmable keys.', ar: 'للمكالمات اليومية: شاشة واضحة 3.4 بوصة و8 أزرار قابلة للبرمجة.' } as L },
			{ model: '6907', text: { en: 'For small spaces: a compact phone with a 2.75-inch screen and 3 programmable keys.', ar: 'للمساحات الصغيرة: هاتف مدمج بشاشة 2.75 بوصة و3 أزرار قابلة للبرمجة.' } as L },
		],
		mitelBody: {
			en: 'Business telephony for offices and hotels, from the main system to the phone on the desk. The Mitel 6900 range runs from the compact 6907 to the touchscreen 6940w.',
			ar: 'أنظمة هاتف للمكاتب والفنادق، من النظام الرئيسي إلى الهاتف على المكتب. وتبدأ سلسلة Mitel 6900 من هاتف 6907 المدمج وتصل إلى 6940w بشاشة اللمس.',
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
