import type { L } from '@/lib/locale';

export type SolutionItem = { name: L; description: L };

export type SolutionCategory = {
	slug: string;
	title: L;
	tagline: L;
	intro: L;
	icon: string;
	items: SolutionItem[];
	/** Optional disclaimer / verification note (e.g. historical references). */
	note?: L;
	/** Relevance to hospitality operations, when applicable. */
	hospitality?: L;
	/** Optional vendor-hosted demo CTA (external link, opens in a new tab). */
	demo?: { url: string; title: L; body: L; cta: L };
};

export const SOLUTIONS: SolutionCategory[] = [
	{
		slug: 'mitel-enterprise-communications',
		icon: 'phone',
		title: { en: 'Mitel Enterprise Communications', ar: 'اتصالات Mitel للمؤسسات' },
		tagline: {
			en: 'Enterprise telephony and collaboration from Mitel — supplied, integrated, and supported by ALOFOQ.',
			ar: 'أنظمة الهاتف المؤسسي والاجتماعات من Mitel — توريد وتركيب ودعم من الأفق.',
		},
		intro: {
			en: 'ALOFOQ supplies and integrates Mitel communications for business and hospitality environments across the Kingdom: from IP, analogue, and hybrid telephony to call management, recording, conferencing, and SIP trunking. ALOFOQ is an authorised Mitel partner with golden partnership status in Saudi Arabia.',
			ar: 'توفر الأفق أنظمة اتصالات Mitel لبيئات الأعمال والقطاع الفندقي في مختلف مناطق المملكة: من الهاتف الشبكي والتناظري والهجين إلى إدارة المكالمات والتسجيل ومؤتمرات الصوت والفيديو وربط SIP. وشركة الأفق شريك معتمد لدى Mitel بمرتبة الشراكة الذهبية في المملكة العربية السعودية.',
		},
		items: [
			{
				name: { en: 'Mitel MiVoice Business', ar: 'Mitel MiVoice Business' },
				description: {
					en: 'The communication backbone for enterprises and hotels: a business phone system that brings voice, mobility, and business applications together on one platform.',
					ar: 'العمود الفقري للاتصال في الشركات والفنادق: نظام هاتف أعمال يجمع الصوت وتطبيقات الأعمال على منصة واحدة.',
				},
			},
			{
				name: { en: 'IP, Analogue & Hybrid Telephony', ar: 'الهاتف الشبكي والتناظري والهجين' },
				description: {
					en: 'Telephony that runs over IP, traditional analogue lines, or a mix of both — letting organisations move at their own pace while protecting existing wiring and equipment.',
					ar: 'أنظمة هاتف تعمل عبر الإنترنت أو خطوط الاستدعاء التقليدية أو مزيج منهما، بما يتيح للمؤسسات التحول التدريجي مع الحفاظ على التجهيزات القائمة.',
				},
			},
			{
				name: { en: 'Mitel Call Centre', ar: 'Mitel لمراكز الاتصال' },
				description: {
					en: 'Contact-centre capability for customer-facing teams: call queuing and routing, and agent tools for inbound and outbound service operations.',
					ar: 'حلول لمراكز الاتصال: طوابير للمكالمات الواردة والصادرة وتوجيهها إلى فرق الخدمة.',
				},
			},
			{
				name: { en: 'Mitel Conferencing', ar: 'Mitel للمؤتمرات' },
				description: {
					en: 'Audio and web conferencing that keeps distributed teams, branches, and hotel business centres connected.',
					ar: 'مؤتمرات صوتية وإلكترونية تحافظ على تواصل الفرق والفروع ومراكز الأعمال في الفنادق.',
				},
			},
			{
				name: { en: 'Mitel Call Recording', ar: 'Mitel لتسجيل المكالمات' },
				description: {
					en: 'Record and review business calls to support service quality, training, and compliance — configured according to the organisation’s own policies.',
					ar: 'تسجيل مكالمات الأعمال ومراجعتها لدعم جودة الخدمة والتدريب والامتثال، وفق سياسات كل مؤسسة.',
				},
			},
			{
				name: { en: 'SIP Trunking Solutions', ar: 'حلول ربط SIP' },
				description: {
					en: 'Voice-over-IP trunking that connects business telephony to the public network — simplifying number management and reducing communication costs.',
					ar: 'ربط الهاتف المؤسسي بالشبكة العامة عبر بروتوكول الإنترنت (SIP) لتبسيط إدارة الأرقام وخفض تكاليف الاتصال.',
				},
			},
			{
				name: { en: 'Mitel Collaboration & Meetings', ar: 'Mitel للتعاون والاجتماعات' },
				description: {
					en: 'Together-work tools — presence, messaging, and meetings — that help teams collaborate across sites.',
					ar: 'أدوات العمل الجماعي: حالة التوفر والرسائل والاجتماعات، لتسهيل تعاون الفرق عبر المواقع.',
				},
			},
			{
				name: { en: 'Phones & Accessories', ar: 'الهواتف والإكسسوارات' },
				description: {
					en: 'Mitel 6900 phones from the compact 6907 to the touchscreen 6940w, with headsets and accessories matched to reception desks, offices, and operational environments.',
					ar: 'هواتف Mitel 6900 من 6907 المدمج إلى 6940w بشاشة اللمس، مع سماعات وإكسسوارات تلائم مكاتب الاستقبال والمكاتب وبيئات التشغيل.',
				},
			},
		],
		hospitality: {
			en: 'In hotels, these systems run the communication backbone: guestroom lines, operator and front-office positions, call management and recording, and the interfaces hotel software builds on.',
			ar: 'في الفنادق، تشغّل هذه الأنظمة العمود الفقري للاتصال: خطوط غرف النزلاء، ومواقع الاستقبال والتحويل، وإدارة المكالمات وتسجيلها، والواجهات التي تبني عليها برمجيات الفندق.',
		},
	},
	{
		slug: 'tiger-tms-hospitality-software',
		icon: 'software',
		title: { en: 'TigerTMS Hospitality Software', ar: 'برمجيات TigerTMS للضيافة' },
		tagline: {
			en: 'AI-first hospitality technology: the AskTiger AI suite and iLink middleware, trusted by 10,000+ properties worldwide.',
			ar: 'تقنية ضيافة قائمة على الذكاء الاصطناعي: مجموعة AskTiger للذكاء الاصطناعي ووسيط iLink، الموثوقة لدى أكثر من 10,000 منشأة حول العالم.',
		},
		intro: {
			en: 'TigerTMS — an Aspire Software company — delivers AI-first technology for hotels and cruise lines: AskTiger handles every guest call and message, while iLink connects the property’s PMS, PBX, and 275+ certified systems. With 40+ years in hospitality engineering and offices across the USA, UK, Germany, and Dubai, the platform runs at 10,000+ properties. ALOFOQ implements and supports these systems as part of a hotel’s communication infrastructure.',
			ar: 'تقدم TigerTMS — التابعة لشركة Aspire Software — تقنيات قائمة على الذكاء الاصطناعي للفنادق وخطوط الإبحار: يتولى AskTiger كل مكالمات النزلاء ورسائلهم، بينما يربط iLink نظام إدارة الفندق ومقسم الهاتف وأكثر من 275 نظامًا معتمدًا في المنشأة. وبخبرة تتجاوز 40 عامًا في هندسة الضيافة ومكاتب في الولايات المتحدة وبريطانيا وألمانيا ودبي، تعمل المنصة في أكثر من 10,000 منشأة. وتقوم شركة الأفق بتطبيق هذه الأنظمة ودعمها ضمن البنية الاتصالية للفندق.',
		},
		items: [
			{
				name: { en: 'AskTiger AI Suite', ar: 'مجموعة AskTiger للذكاء الاصطناعي' },
				description: {
					en: 'A hospitality-trained AI suite: a natural-sounding voice agent that answers every call 24/7 in the caller’s language, a no-code custom AI agent builder, full-journey guest messaging over WhatsApp, SMS, and web chat, and a service dashboard that routes every request to the right team.',
					ar: 'مجموعة ذكاء اصطناعي مدرَّبة على الضيافة: وكيل صوتي طبيعي يجيب عن كل مكالمة على مدار الساعة ولغة المتصل، ومنشئ وكلاء ذكاء اصطناعي مخصصين دون برمجة، ورسائل نزلاء عبر الرحلة كاملة على واتساب وSMS ودردشة الويب، ولوحة تشغيل توجّه كل طلب إلى الفريق المناسب.',
				},
			},
			{
				name: { en: 'iLink Middleware', ar: 'وسيط iLink' },
				description: {
					en: 'The world’s most widely deployed hospitality middleware — 275+ certified integrations connecting the PMS, PBX, POS, door locks, Wi-Fi, IPTV, and more on one platform.',
					ar: 'الأكثر انتشارًا عالميًا كوسيط للضيافة — أكثر من 275 تكاملًا معتمدًا يربط نظام إدارة الفندق ومقسم الهاتف ونقاط البيع وأقفال الغرف والواي فاي وIPTV وغيرها على منصة واحدة.',
				},
			},
			{
				name: { en: 'iCharge Communications Management', ar: 'إدارة الاتصالات iCharge' },
				description: {
					en: 'Enterprise communications management for hotels: call accounting and charge distribution from guest rooms, plus analytics and iAlert intelligent alerting.',
					ar: 'إدارة الاتصالات المؤسسية للفنادق: فوترة وتوزيع تكاليف الهاتف من غرف النزلاء، مع تحليلات وتنبيهات ذكية عبر iAlert.',
				},
			},
			{
				name: { en: 'innLine Voice Mail & Guest Wake-up', ar: 'خدمات innLine للبريد الصوتي والاستيقاظ' },
				description: {
					en: 'Feature-rich voice messaging and guest wake-up calls — now extended by AskTiger’s AI voice for automated, multilingual service.',
					ar: 'خدمات البريد الصوتي وتنبيهات استيقاظ النزلاء — ويعززها الآن صوت AskTiger الذكي لخدمة آلية متعددة اللغات.',
				},
			},
			{
				name: { en: 'iPortal Mobile Guest Services', ar: 'iPortal لخدمات النزلاء عبر الجوال' },
				description: {
					en: 'Award-winning, QR-based mobile guest services — requests and services from the guest’s own phone, with no app download required.',
					ar: 'خدمات نزلاء حائزة على جوائز قائمة على رمز QR — الخدمات والطلبات من هاتف النزيل نفسه، دون الحاجة إلى تنزيل أي تطبيق.',
				},
			},
		],
		hospitality: {
			en: 'In hotel operations, AskTiger answers every call around the clock in the guest’s language, innLine handles voicemail and wake-up calls, iCharge posts accurate call charges at checkout, and iLink keeps the PMS, PBX, and guest systems in sync — so the journey from booking to departure runs on one connected platform.',
			ar: 'في تشغيل الفنادق، يجيب AskTiger عن كل مكالمة على مدار الساعة بلغة النزيل، ويتولى innLine البريد الصوتي وتنبيهات الاستيقاظ، ويسجّل iCharge رسوم المكالمات الدقيقة عند المغادرة، ويبقي iLink نظام إدارة الفندق ومقسم الهاتف وأنظمة النزلاء متزامنة — لتسير رحلة النزيل من الحجز إلى المغادرة على منصة واحدة مترابطة.',
		},
	},
	{
		slug: 'meeraapps-evoa-voice-operations',
		icon: 'monitor',
		title: { en: 'MeeraApps EVOA Voice Operations', ar: 'منصة MeeraApps EVOA لعمليات الصوت' },
		tagline: {
			en: 'Unified voice operations on Mitel infrastructure: call accounting, real-time wallboards, emergency alerts, and QR guest services — implemented and supported by ALOFOQ.',
			ar: 'عمليات صوت موحدة على بنية Mitel: فوترة المكالمات، ولوحات مراقبة لحظية، وتنبيهات طوارئ، وخدمات نزلاء عبر رمز QR — التنفيذ والدعم من الأفق.',
		},
		intro: {
			en: 'MeeraApps Technology builds EVOA, a unified voice-operations platform that runs on the Mitel infrastructure ALOFOQ installs and supports: call accounting across 14 PBX systems, real-time supervisor wallboards streamed from Mitel CX, SNMP emergency alerts fanned out in under a second, phone display for Mitel 6900 handsets, and QR-based guest services for hotels. The platform runs on-premise on Windows Server and supports eight languages, including first-class Arabic RTL. ALOFOQ implements, integrates, and supports these systems as part of your communication infrastructure.',
			ar: 'تبني شركة MeeraApps Technology منصة EVOA الموحدة لتشغيل الصوت، وتعمل المنصة على بنية Mitel التي تركّبها الأفق وتدعمها: فوترة المكالمات عبر 14 نظام PBX، ولوحات إشراف لحظية تُبث من Mitel CX، وتنبيهات طوارئ عبر SNMP تُوجَّه في أقل من ثانية، وعرض على هواتف Mitel 6900، وخدمات نزلاء قائمة على رمز QR. وتعمل المنصة محليًا على خوادم Windows وتدعم ثماني لغات، بينها العربية بدعم أصلي من اليمين إلى اليسار. وتقوم الأفق بتطبيق هذه الأنظمة ودمجها ودعمها ضمن البنية الاتصالية لديك.',
		},
		items: [
			{
				name: { en: 'Call Accounting & Reporting', ar: 'فوترة المكالمات والتقارير' },
				description: {
					en: 'Every call from every PBX in one searchable grid: automatic costing with configurable tariffs, allocation to departments and cost centres, per-property branding on PDF and Excel reports, and scheduled delivery.',
					ar: 'كل مكالمة من كل نظام PBX في جدول واحد قابل للبحث: تسعير آلي بتعريفات قابلة للضبط، وتوزيع على الأقسام ومراكز التكلفة، وهوية خاصة لكل منشأة على تقارير PDF وExcel، وإرسال مجدول.',
				},
			},
			{
				name: { en: 'Real-Time Wallboards (Mitel CX)', ar: 'لوحات المراقبة اللحظية (Mitel CX)' },
				description: {
					en: 'Live supervisor dashboards streamed from Mitel CX over SignalR — calls waiting in queue, per-agent presence, and a full-screen TV kiosk mode for the operations centre. True push, not polling.',
					ar: 'لوحات إشراف لحظية تُبث من Mitel CX عبر SignalR — المكالمات المنتظرة في الطوابير، وحالة كل وكيل، ووضع شاشة تلفزيونية كاملة لمركز التشغيل. بث فوري حقيقي، وليس تحديثًا دوريًا.',
				},
			},
			{
				name: { en: 'Emergency Alerts & Mitel 6900 Display', ar: 'تنبيهات الطوارئ وعرض هواتف Mitel 6900' },
				description: {
					en: 'An SNMP receiver decodes Mitel emergency-response events and fans out to handsets, a Windows desktop notifier, and email groups in under a second, with full acknowledgement. Mitel 6900 handsets show live status screens, agent state, and emergency pop-ups.',
					ar: 'مستقبِل SNMP يقرأ أحداث الاستجابة للطوارئ من Mitel ويوجهها إلى الهواتف وتطبيق لسطح المكتب ومجموعات البريد في أقل من ثانية، مع إمكانية إقرار الاستلام بالكامل. وتعرض هواتف Mitel 6900 شاشات حالة لحظية وحالة الوكلاء ونوافذ منبثقة للطوارئ.',
				},
			},
			{
				name: { en: 'EVOA Hospitality Portal', ar: 'بوابة الضيافة من EVOA' },
				description: {
					en: 'The guest’s own phone becomes the room phone: scan the QR code and one tap reaches the front desk, housekeeping, or room service. Runs on the property’s existing Mitel MiVoice Business and Border Gateway — no app, no handset rollout, no dial-plan change.',
					ar: 'هاتف النزيل نفسه يصبح هاتف الغرفة: يمسح رمز QR بضغطة واحدة فيصل إلى المكتب الأمامي أو التدبير الفندقي أو خدمة الغرف. ويعمل على نظامَي Mitel MiVoice Business وBorder Gateway الموجودَين في المنشأة — دون تطبيق، ودون استبدال الهواتف، ودون تعديل في خطة الترقيم.',
				},
			},
			{
				name: { en: 'Hotel Wake-Up Logger', ar: 'مسجّل تنبيهات الاستيقاظ' },
				description: {
					en: 'Every wake-up call MiVoice Business places is recorded with each attempt and a plain-language outcome. The duty manager’s register is produced automatically each morning as PDF or Excel — leading with the calls that were never made at all.',
					ar: 'تُسجَّل كل مكالمة استيقاظ يجريها نظام MiVoice Business مع كل محاولة والنتيجة بلغة واضحة. ويُحرَّر سجل مسؤول المناوبة تلقائيًا كل صباح بصيغة PDF أو Excel — يتصدره أولًا المكالمات التي لم تُجرَ أصلاً.',
				},
			},
		],
		hospitality: {
			en: 'In hotels, the Hospitality Portal turns every guest’s phone into a room phone over the property’s existing Mitel system, the Wake-Up Logger proves each morning that guest wake-ups actually happened, and EVOA call accounting posts accurate charges for checkout — all on the Mitel backbone ALOFOQ installs and supports.',
			ar: 'في الفنادق، تحول بوابة الضيافة هاتف كل نزيل إلى هاتف غرفة عبر نظام Mitel الموجود في المنشأة، ويثبت مسجّل الاستيقاظ كل صباح أن تنبيهات النزلاء تمت فعلًا، وتحمل فوترة المكالمات في EVOA رسومًا دقيقة عند المغادرة — وذلك كله على بنية Mitel التي تركّبها الأفق وتدعمها.',
		},
		demo: {
			url: 'https://meeraapps.com/demo-request/',
			title: { en: 'See EVOA in action', ar: 'شاهد EVOA وهو يعمل' },
			body: {
				en: 'Request a live demo on the MeeraApps website — or contact ALOFOQ and we will arrange one for your property or organisation.',
				ar: 'اطلب عرضًا توضيحيًا مباشرًا عبر موقع MeeraApps — أو تواصل مع الأفق وسنرتّبه لمنشأتك أو مؤسستك.',
			},
			cta: { en: 'Request a demo', ar: 'اطلب عرضًا توضيحيًا' },
		},
	},
	{
		slug: 'telematrix-hospitality-telephones',
		icon: 'phone-classic',
		title: { en: 'TeleMatrix Hospitality Telephones', ar: 'هواتف TeleMatrix للضيافة' },
		tagline: {
			en: 'Analogue telephones and accessories designed for guestrooms.',
			ar: 'هواتف تناظرية وإكسسوارات مخصصة لغرف النزلاء.',
		},
		intro: {
			en: 'TeleMatrix supplies hospitality analogue telephones and accessories. ALOFOQ provides them as part of guestroom communication packages, backed by our installation and after-sales service.',
			ar: 'توفر TeleMatrix هواتف تناظرية وإكسسوارات مخصصة للقطاع الفندقي. وتقدمها الأفق ضمن حلول غرف النزلاء، مدعومة بخدمات التركيب وما بعد البيع لدينا.',
		},
		// Facts from the TeleMatrix 3300 Series page: telematrix.net/3300-series.html
		items: [
			{
				name: { en: '3300 Series Guestroom Phones', ar: 'هواتف غرف النزلاء من سلسلة 3300' },
				description: {
					en: 'Single and two-line desk phones with 5 or 10 one-touch keys for services such as the front desk and room service, a speakerphone, and a message light for one-touch voicemail. They sit on a desk or mount on the wall.',
					ar: 'هواتف مكتبية بخط واحد أو خطين، مع 5 أو 10 أزرار سريعة لخدمات مثل مكتب الاستقبال وخدمة الغرف، ومكبر صوت، وضوء رسائل للوصول إلى البريد الصوتي بلمسة واحدة. توضع على المكتب أو تُثبَّت على الجدار.',
				},
			},
			{
				name: { en: '3300 Lobby Phones', ar: 'هواتف الردهة 3300' },
				description: {
					en: 'Courtesy phones without a keypad for lobbies and shared areas, on a desk or on the wall.',
					ar: 'هواتف خدمة دون لوحة أرقام للردهات والمناطق المشتركة، على المكتب أو على الجدار.',
				},
			},
			{
				name: { en: '3300TRM Trimline Phones', ar: 'هواتف 3300TRM النحيفة' },
				description: {
					en: 'Slim matching phones for bathrooms and common areas, with the dial keys on the handset and a message waiting light.',
					ar: 'هواتف نحيفة متناسقة لدورات المياه والمناطق المشتركة، بأزرار اتصال على السماعة وضوء تنبيه للرسائل.',
				},
			},
			{
				name: { en: 'Faceplates & Accessories', ar: 'واجهات الهواتف والإكسسوارات' },
				description: {
					en: 'The full-length faceplate can be customised for the property, with seven standard handset accent colours to choose from, plus the accessories that complete a guestroom installation.',
					ar: 'يمكن تخصيص الواجهة الكاملة للهاتف بما يناسب المنشأة، مع سبعة ألوان قياسية للسماعة، إضافة إلى الإكسسوارات المكملة لتركيب هواتف غرف النزلاء.',
				},
			},
		],
		hospitality: {
			en: 'The bedside and desk telephone remains the guest’s most-used device in the room. Hospitality-grade handsets keep that experience reliable, familiar, and easy to operate.',
			ar: 'يظل هاتف الغرفة بجوار السرير ومكتبه الجهاز الأكثر استخدامًا من النزيل. وتحافظ الهواتف المصممة للقطاع الفندقي على هذه التجربة موثوقة ومألوفة وسهلة التشغيل.' },
	},
	{
		slug: 'video-conferencing',
		icon: 'video',
		title: { en: 'Video Conferencing Systems', ar: 'أنظمة مؤتمرات الفيديو' },
		tagline: {
			en: 'Mitel-based video conferencing that brings distant teams into the same room.',
			ar: 'مؤتمرات فيديو قائمة على Mitel تجمع الفرق البعيدة في غرفة واحدة.',
		},
		intro: {
			en: 'ALOFOQ designs, supplies, and supports video conferencing systems using Mitel video conferencing products, connecting boardrooms, meeting rooms, and distributed sites.',
			ar: 'تصمم الأفق أنظمة مؤتمرات الفيديو وتوردها وتدعمها باستخدام منتجات Mitel، لربط القاعات وغرف الاجتماعات والمواقع المتباعدة.',
		},
		items: [
			{
				name: { en: 'Mitel Video Conferencing', ar: 'مؤتمرات فيديو Mitel' },
				description: {
					en: 'Video conferencing systems built on Mitel products, mapped to your meeting rooms and network.',
					ar: 'أنظمة مؤتمرات فيديو قائمة على منتجات Mitel، مصممة بما يناسب غرف الاجتماعات والشبكة لديك.',
				},
			},
			{
				name: { en: 'Design, Installation & Support', ar: 'التصميم والتركيب والدعم' },
				description: {
					en: 'Engineering, installation, integration, and after-sales support from the ALOFOQ team.',
					ar: 'الهندسة والتركيب والتكامل ودعم ما بعد البيع من فريق الأفق.',
				},
			},
		],
	},
];

export function getSolution(slug: string): SolutionCategory | undefined {
	return SOLUTIONS.find((s) => s.slug === slug);
}