import type { L } from '@/lib/locale';

type Item = { title: L; text: L };

/**
 * Hotel PBX sections of the Hospitality page.
 *
 * Platform facts come from Mitel: mitel.com/products/mivoice-business (scale, deployment, hotel
 * system integration, local survivability) and the AG4100 Analog Gateways Quick Installation
 * Guide, 08/2026 (24 and 72 ports, MiVoice Business support, lines over 800 m). Room-to-PBX cabling is an ALOFOQ
 * service confirmed by the client (2027-01-01).
 */
export const HOTEL_PBX = {
	hybrid: {
		title: { en: 'One hybrid system, *analogue and IP*', ar: 'نظام هجين واحد، *تناظري وIP*' } as L,
		lead: {
			en: 'Guest rooms keep simple analogue phones on copper cable. Reception and offices use IP phones on the network. Both meet in the same PBX.',
			ar: 'تبقى في غرف النزلاء هواتف تناظرية بسيطة على كابلات نحاسية، وتستخدم مكاتب الاستقبال والإدارة هواتف IP عبر الشبكة، ويلتقي الاثنان في مقسم واحد.',
		} as L,
		drawingAlt: {
			en: 'Cutaway drawing of a hotel. Copper cables run from the analogue phone in each guest room, down the riser, to the distribution frame and the Mitel AG4124 and AG4172 analogue gateways in the data centre, which reach the PBX through a network switch. IP phones and the reception computer reach the PBX through the same switch, and the hotel’s property management system (PMS) is on that switch too, sending check-ins and check-outs to the PBX. Outside lines leave the PBX for the telephone network.',
			ar: 'رسم مقطعي لفندق: تمتد كابلات نحاسية من الهاتف التناظري في كل غرفة عبر المسار الرأسي إلى إطار التوزيع وبوابتي Mitel AG4124 وAG4172 التناظريتين في مركز البيانات، اللتين تتصلان بالمقسم عبر محوّل الشبكة. وتتصل هواتف IP وحاسوب الاستقبال بالمقسم عبر المحوّل نفسه، ويتصل به أيضًا نظام إدارة الفندق (PMS) الذي يرسل عمليات تسجيل الدخول والمغادرة إلى المقسم، وتخرج الخطوط الخارجية من المقسم إلى شبكة الهاتف.',
		} as L,
		copper: { en: 'Analogue (copper)', ar: 'تناظري (نحاس)' } as L,
		ip: { en: 'IP (network)', ar: 'IP (الشبكة)' } as L,
		outside: { en: 'Outside lines', ar: 'الخطوط الخارجية' } as L,
		checkIn: { en: 'Check-in', ar: 'الوصول' } as L,
		checkOut: { en: 'Check-out', ar: 'المغادرة' } as L,
		labels: {
			room: { en: 'Data centre', ar: 'مركز البيانات' } as L,
			frame: { en: 'Main frame', ar: 'إطار التوزيع' } as L,
			gateways: { en: 'Analogue gateways', ar: 'البوابات التناظرية' } as L,
			pbx: { en: 'MiVoice Business', ar: 'MiVoice Business' } as L,
			network: { en: 'Network switch', ar: 'محوّل الشبكة' } as L,
			pms: { en: 'Hotel system', ar: 'نظام الفندق' } as L,
		},
		/** Played by `HybridDiagram.astro`. `feature` and `intro` open each moment; `steps` follow. */
		moments: [
			{
				id: 'checkin',
				icon: 'arrive',
				feature: { en: 'Check-in', ar: 'تسجيل الدخول' } as L,
				intro: { en: 'A guest arrives at the hotel.', ar: 'يصل نزيل إلى الفندق.' } as L,
				title: { en: 'A guest checks in', ar: 'نزيل يسجّل دخوله' } as L,
				steps: [
					{ en: 'Reception checks the guest in on the PMS.', ar: 'يسجّل الاستقبال دخول النزيل في نظام إدارة الفندق.' },
					{ en: 'The PMS sends the guest’s name and VIP status to the Mitel system.', ar: 'يرسل نظام الإدارة اسم النزيل وحالة VIP إلى نظام Mitel.' },
					{ en: 'Both follow the guest to room 204, and the room phone is ready.', ar: 'ينتقل الاسم وحالة VIP مع النزيل إلى الغرفة 204، ويصبح هاتفها جاهزًا.' },
				] as L[],
			},
			{
				id: 'roomcall',
				icon: 'phone',
				feature: { en: 'Room calls', ar: 'مكالمات الغرف' } as L,
				intro: { en: 'The guest in room 204 would like extra towels.', ar: 'النزيل في الغرفة 204 يطلب مناشف إضافية.' } as L,
				title: { en: 'The guest calls reception', ar: 'النزيل يتصل بالاستقبال' } as L,
				steps: [
					{ en: 'The guest picks up the analogue room phone.', ar: 'يرفع النزيل سماعة هاتف الغرفة التناظري.' },
					{ en: 'The call passes through the gateway to the PBX.', ar: 'تمر المكالمة عبر البوابة إلى المقسم.' },
					{ en: 'Reception answers on an IP phone.', ar: 'يرد الاستقبال من هاتف IP.' },
				] as L[],
			},
			{
				id: 'wakeup',
				icon: 'clock',
				feature: { en: 'Wake-up call', ar: 'مكالمة الإيقاظ' } as L,
				intro: { en: 'It is still dark, and the guest has asked for a wake-up call.', ar: 'ما زال الوقت ليلًا، وقد طلب النزيل مكالمة إيقاظ.' } as L,
				title: { en: 'A wake-up call', ar: 'مكالمة إيقاظ' } as L,
				steps: [
					{ en: 'The PMS passes the wake-up time to the phone system.', ar: 'يرسل نظام الإدارة موعد الإيقاظ إلى نظام الهاتف.' },
					{ en: 'In the morning, the PBX rings the room.', ar: 'في الصباح، يتصل المقسم بالغرفة.' },
					{ en: 'The guest picks up, and the day begins.', ar: 'يرد النزيل ويبدأ يومه.' },
				] as L[],
			},
			{
				id: 'checkout',
				icon: 'leave',
				feature: { en: 'Check-out', ar: 'المغادرة' } as L,
				intro: { en: 'The guest comes down to the lobby to check out.', ar: 'ينزل النزيل إلى الردهة لتسجيل المغادرة.' } as L,
				title: { en: 'The guest checks out', ar: 'النزيل يغادر' } as L,
				steps: [
					{ en: 'Reception checks the guest out on the PMS.', ar: 'يسجّل الاستقبال المغادرة في نظام إدارة الفندق.' },
					{ en: 'Room 204 becomes vacant on the phone system.', ar: 'تصبح الغرفة 204 شاغرة في نظام الهاتف.' },
					{ en: 'Its call permissions return to the hotel’s default.', ar: 'تعود صلاحيات الاتصال فيها إلى الإعداد الافتراضي للفندق.' },
				] as L[],
			},
		],
		vacant: { en: '204: vacant', ar: '204: شاغرة' } as L,
		/** Example guest on the card that follows the check-in. */
		guest: { en: 'Mr. Khalid', ar: 'السيد خالد' } as L,
		steps: [
			{
				title: { en: 'Room phone', ar: 'هاتف الغرفة' },
				text: { en: 'An analogue phone by the bed, with its own extension.', ar: 'هاتف تناظري بجانب السرير، برقم داخلي خاص به.' },
			},
			{
				title: { en: 'Riser', ar: 'المسار الرأسي' },
				text: { en: 'Each floor’s room lines are collected and taken down the building.', ar: 'تُجمع خطوط غرف كل طابق وتُنزل عبر المبنى.' },
			},
			{
				title: { en: 'Main distribution frame', ar: 'إطار التوزيع الرئيسي' },
				text: { en: 'Every room line ends here, so any extension can be traced.', ar: 'تنتهي هنا خطوط الغرف كلها، فيسهل تتبّع أي رقم داخلي.' },
			},
			{
				title: { en: 'Mitel AG4124 and AG4172', ar: 'Mitel AG4124 وAG4172' },
				text: { en: 'Analogue gateways for 24 and 72 phones. They connect the copper lines to the PBX over the network, using SIP.', ar: 'بوابتان تناظريتان تستوعبان 24 و72 هاتفًا، وتربطان الخطوط النحاسية بالمقسم عبر الشبكة ببروتوكول SIP.' },
			},
			{
				title: { en: 'Mitel MiVoice Business', ar: 'Mitel MiVoice Business' },
				text: { en: 'The PBX. Analogue and IP extensions share one numbering plan.', ar: 'المقسم نفسه، حيث تشترك الأرقام التناظرية وأرقام IP في خطة ترقيم واحدة.' },
			},
			{
				title: { en: 'IP phones', ar: 'هواتف IP' },
				text: { en: 'Reception and offices connect through the hotel network.', ar: 'يتصل الاستقبال والمكاتب عبر شبكة الفندق.' },
			},
			{
				title: { en: 'Hotel system (PMS)', ar: 'نظام إدارة الفندق (PMS)' },
				text: { en: 'On the same network, it tells the PBX about every check-in and check-out.', ar: 'على الشبكة نفسها، ويُبلغ المقسم بكل تسجيل دخول ومغادرة.' },
			},
			{
				title: { en: 'Outside lines', ar: 'الخطوط الخارجية' },
				text: { en: 'SIP trunks link the hotel to the public telephone network.', ar: 'تربط خطوط SIP الفندق بشبكة الهاتف العامة.' },
			},
		] as Item[],
	},

	/** From Mitel's MiVoice Business Console help (check-in/check-out) and the iLink guide for MiVoice Business. */
	pms: {
		title: { en: 'Linked to your *PMS*', ar: 'مرتبط *بنظام إدارة الفندق*' } as L,
		lead: {
			en: 'The Mitel system and the property management system talk over the hotel’s own network, usually through TigerTMS iLink, so reception works in one place and the phones follow.',
			ar: 'يتبادل نظام Mitel ونظام إدارة الفندق (PMS) البيانات عبر شبكة الفندق نفسها، وغالبًا من خلال TigerTMS iLink، فيعمل موظف الاستقبال من مكان واحد وتتبعه الهواتف.',
		} as L,
		items: [
			{
				title: { en: 'Check-in', ar: 'تسجيل الدخول' },
				text: { en: 'The room becomes occupied on the phone system, the guest’s name and VIP status go with it, and its call permissions are set.', ar: 'تصبح الغرفة مشغولة في نظام الهاتف، وينتقل إليها اسم النزيل وحالة VIP، وتُضبط صلاحيات الاتصال فيها.' },
			},
			{
				title: { en: 'During the stay', ar: 'أثناء الإقامة' },
				text: { en: 'Room moves and wake-up calls pass from the PMS to the phone system.', ar: 'تنتقل عمليات تغيير الغرف ومكالمات الإيقاظ من نظام إدارة الفندق إلى نظام الهاتف.' },
			},
			{
				title: { en: 'Check-out', ar: 'المغادرة' },
				text: { en: 'The room becomes vacant, and its call permissions return to the hotel’s default.', ar: 'تصبح الغرفة شاغرة، وتعود صلاحيات الاتصال إلى الإعداد الافتراضي للفندق.' },
			},
			{
				title: { en: 'Room status', ar: 'حالة الغرفة' },
				text: { en: 'Room status updates can go back from the phone system to the PMS.', ar: 'يمكن إرسال تحديثات حالة الغرفة من نظام الهاتف إلى نظام إدارة الفندق.' },
			},
		] as Item[],
	},

	cabling: {
		title: { en: 'Cabling, *from the room to the PBX*', ar: 'التمديدات، *من الغرفة إلى المقسم*' } as L,
		lead: {
			en: 'The phone system and the cable behind it come from one team, so there is one number to call when a room phone goes silent.',
			ar: 'نظام الهاتف والكابلات التي يعمل عليها من فريق واحد، فلديك جهة واحدة تتصل بها إن تعطّل هاتف غرفة.',
		} as L,
		items: [
			{
				title: { en: 'In the room', ar: 'داخل الغرفة' },
				text: { en: 'Telephone outlets by the bed, at the desk and in the bathroom, as the hotel’s design requires.', ar: 'مخارج هاتف بجانب السرير وعند المكتب وفي دورة المياه، حسب تصميم الفندق.' },
			},
			{
				title: { en: 'Floors and riser', ar: 'الطوابق والمسار الرأسي' },
				text: { en: 'Copper pairs from each room to the floor’s distribution point, then multi-pair cable down the riser.', ar: 'أزواج نحاسية من كل غرفة إلى نقطة التوزيع في الطابق، ثم كابل متعدد الأزواج عبر المسار الرأسي.' },
			},
			{
				title: { en: 'Data centre', ar: 'مركز البيانات' },
				text: { en: 'Termination on the main distribution frame and connection to the Mitel gateways, which support lines longer than 800 metres.', ar: 'إنهاء الكابلات على إطار التوزيع الرئيسي وتوصيلها ببوابات Mitel التي تدعم خطوطًا يزيد طولها على 800 متر.' },
			},
			{
				title: { en: 'Testing', ar: 'الاختبار' },
				text: { en: 'Each extension is tested from the room phone to the PBX before handover.', ar: 'يُختبر كل رقم داخلي من هاتف الغرفة إلى المقسم قبل التسليم.' },
			},
		] as Item[],
	},

	mitel: {
		title: { en: 'Why *Mitel MiVoice Business*', ar: 'لماذا *Mitel MiVoice Business*' } as L,
		items: [
			{
				title: { en: 'Grows with the property', ar: 'ينمو مع المنشأة' },
				text: { en: 'Mitel rates the platform from 5 to 65,000 users, from a small hotel to a group of towers.', ar: 'تحدد Mitel سعة المنصة من 5 إلى 65,000 مستخدم، من فندق صغير إلى مجموعة أبراج.' },
			},
			{
				title: { en: 'Runs where you need it', ar: 'يعمل حيث تحتاج' },
				text: { en: 'On a Mitel controller or standard server on site, in a private or public cloud, or a mix of these.', ar: 'على وحدة تحكم من Mitel أو خادم قياسي في الموقع، أو في سحابة خاصة أو عامة، أو مزيج منها.' },
			},
			{
				title: { en: 'Connects to hotel systems', ar: 'يرتبط بأنظمة الفندق' },
				text: { en: 'Built to integrate with property management and reservation systems.', ar: 'مصمم للتكامل مع أنظمة إدارة الفنادق والحجوزات.' },
			},
			{
				title: { en: 'Keeps local calls working', ar: 'يُبقي المكالمات الداخلية عاملة' },
				text: { en: 'Local calling can continue if the wide-area network link goes down.', ar: 'يمكن أن تستمر المكالمات المحلية عند انقطاع الاتصال بالشبكة الواسعة.' },
			},
		] as Item[],
		source: { en: 'Product information from Mitel', ar: 'معلومات المنتج من Mitel' } as L,
		sourceUrl: 'https://www.mitel.com/products/mivoice-business',
	},

	faqTitle: { en: 'Common *questions*', ar: 'أسئلة *شائعة*' } as L,
	faq: [
		{
			title: { en: 'Can we keep our analogue room phones with a new PBX?', ar: 'هل يمكننا الاحتفاظ بهواتف الغرف التناظرية مع مقسم جديد؟' },
			text: {
				en: 'In most cases, yes. MiVoice Business supports analogue phones through Mitel analogue gateways, alongside IP phones. We check your phone models first.',
				ar: 'نعم في معظم الحالات. يدعم MiVoice Business الهواتف التناظرية عبر بوابات Mitel التناظرية إلى جانب هواتف IP، ونتحقق أولًا من طرازات هواتفكم.',
			},
		},
		{
			title: { en: 'Can the existing room cabling be reused?', ar: 'هل يمكن استخدام كابلات الغرف الحالية؟' },
			text: {
				en: 'Often, if it is in good condition. We test it during the site survey and replace only what needs replacing.',
				ar: 'غالبًا، إذا كانت بحالة جيدة. نختبرها أثناء معاينة الموقع ونستبدل ما يحتاج إلى استبدال فقط.',
			},
		},
		{
			title: { en: 'Should guest rooms have analogue or IP phones?', ar: 'هل الأنسب لغرف النزلاء هواتف تناظرية أم IP؟' },
			text: {
				en: 'Analogue suits rooms that need a simple phone, and takes its power from the gateway over the phone cable. IP suits suites and offices that need a screen and more features. A hybrid system lets you choose room by room.',
				ar: 'الهاتف التناظري مناسب للغرف التي تحتاج إلى هاتف بسيط، ويستمد طاقته من البوابة عبر كابل الهاتف. أما هاتف IP فيناسب الأجنحة والمكاتب التي تحتاج إلى شاشة ومزايا أكثر. ويتيح النظام الهجين الاختيار لكل غرفة.',
			},
		},
		{
			title: { en: 'Does the PBX connect to our property management system?', ar: 'هل يرتبط المقسم بنظام إدارة الفندق لدينا؟' },
			text: {
				en: 'Yes, where your system is supported. We use TigerTMS iLink, which has more than 275 certified integrations, to link the PBX with the hotel’s other systems.',
				ar: 'نعم، متى كان نظامكم مدعومًا. نستخدم TigerTMS iLink الذي يضم أكثر من 275 تكاملًا معتمدًا لربط المقسم بأنظمة الفندق الأخرى.',
			},
		},
		{
			title: { en: 'Can the work be done while the hotel is open?', ar: 'هل يمكن تنفيذ العمل والفندق يعمل؟' },
			text: {
				en: 'The work can be planned floor by floor with your team, and kept away from Ramadan and Hajj.',
				ar: 'يمكن تخطيط العمل طابقًا بطابق مع فريقكم، بعيدًا عن موسمي رمضان والحج.',
			},
		},
	] as Item[],
} as const;
