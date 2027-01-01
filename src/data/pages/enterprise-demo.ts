import type { L } from '@/lib/locale';

/**
 * Animated office drawing on the Enterprise page (`OfficeDemo.astro`).
 *
 * Every moment shows something already described in `solutions.ts`: SIP trunks, call centre,
 * recording, wallboards, video conferencing, analogue phones and EVOA emergency alerts.
 * The wallboard numbers are illustrative.
 */
export const OFFICE_DEMO = {
	title: { en: 'See your *offices at work*', ar: 'شاهد *مكاتبك وهي تعمل*' } as L,
	lead: {
		en: 'Four moments from a working day, and what the phone system does in each one. Choose any of them.',
		ar: 'أربع لحظات من يوم العمل، وما يفعله نظام الهاتف في كل منها. اختر أيًا منها.',
	} as L,
	drawingAlt: {
		en: 'Cutaway drawing of a head office with a meeting room, a manager’s office, a contact centre, security and reception. Phones and screens are cabled to a server room holding a gateway, a Mitel MiVoice Business PBX, a network switch, call recording and EVOA. A network link joins a branch office, and a SIP line joins the public telephone network and a customer.',
		ar: 'رسم مقطعي لمقر رئيسي فيه غرفة اجتماعات ومكتب مدير ومركز اتصال وأمن واستقبال. ترتبط الهواتف والشاشات بغرفة خوادم تضم بوابة ومقسم Mitel MiVoice Business ومحوّل شبكة وتسجيل المكالمات وEVOA. ويربط خط شبكة مكتب الفرع، ويربط خط SIP شبكة الهاتف العامة وأحد العملاء.',
	} as L,
	labels: {
		meeting: { en: 'Meeting room', ar: 'غرفة الاجتماعات' } as L,
		office: { en: 'Manager', ar: 'المدير' } as L,
		centre: { en: 'Contact centre', ar: 'مركز الاتصال' } as L,
		security: { en: 'Security', ar: 'الأمن' } as L,
		reception: { en: 'Reception', ar: 'الاستقبال' } as L,
		server: { en: 'Server room', ar: 'غرفة الخوادم' } as L,
		gateway: { en: 'Gateway', ar: 'البوابة' } as L,
		recording: { en: 'Recording', ar: 'التسجيل' } as L,
		network: { en: 'Switch', ar: 'المحوّل' } as L,
		branch: { en: 'Branch office', ar: 'مكتب الفرع' } as L,
		customer: { en: 'Customer', ar: 'العميل' } as L,
		link: { en: 'Company network', ar: 'شبكة الشركة' } as L,
		waiting: { en: 'Waiting', ar: 'في الانتظار' } as L,
		answered: { en: 'Answered', ar: 'تم الرد' } as L,
	},
	pause: { en: 'Pause', ar: 'إيقاف مؤقت' } as L,
	play: { en: 'Play', ar: 'تشغيل' } as L,
	/** `feature` and `intro` open each moment in the caption above the drawing; `steps` follow. */
	moments: [
		{
			id: 'call',
			feature: { en: 'Contact centre', ar: 'مركز الاتصال' } as L,
			intro: { en: 'A customer needs help and picks up the phone.', ar: 'عميل يحتاج إلى مساعدة فيتصل بالشركة.' } as L,
			title: { en: 'A customer calls', ar: 'عميل يتصل' } as L,
			steps: [
				{ en: 'The call arrives on a SIP line.', ar: 'تصل المكالمة عبر خط SIP.' },
				{ en: 'MiVoice Business sends it to a free agent.', ar: 'يوجّهها MiVoice Business إلى موظف متاح.' },
				{ en: 'The call is recorded and the wallboard updates.', ar: 'تُسجَّل المكالمة وتتحدّث لوحة المتابعة.' },
			] as L[],
		},
		{
			id: 'branch',
			feature: { en: 'Calls between offices', ar: 'المكالمات بين المكاتب' } as L,
			intro: { en: 'The manager needs a quick answer from the branch.', ar: 'المدير يحتاج إلى إجابة سريعة من الفرع.' } as L,
			title: { en: 'Head office calls the branch', ar: 'المقر الرئيسي يتصل بالفرع' } as L,
			steps: [
				{ en: 'The manager dials a colleague’s extension.', ar: 'يطلب المدير الرقم الداخلي لزميله.' },
				{ en: 'The call travels over the company network.', ar: 'تنتقل المكالمة عبر شبكة الشركة.' },
				{ en: 'The branch phone rings as if it were next door.', ar: 'يرن هاتف الفرع كأنه في المكتب المجاور.' },
			] as L[],
		},
		{
			id: 'video',
			feature: { en: 'Video meeting', ar: 'اجتماع فيديو' } as L,
			intro: { en: 'The team in the meeting room is ready to meet the branch.', ar: 'الفريق في غرفة الاجتماعات مستعد للاجتماع مع الفرع.' } as L,
			title: { en: 'Two offices, one meeting', ar: 'مكتبان في اجتماع واحد' } as L,
			steps: [
				{ en: 'The meeting room starts a video call.', ar: 'تبدأ غرفة الاجتماعات مكالمة فيديو.' },
				{ en: 'The branch joins on its own screen.', ar: 'ينضم الفرع من شاشته.' },
				{ en: 'Both teams see and hear each other.', ar: 'يرى الفريقان ويسمعان بعضهما.' },
			] as L[],
		},
		{
			id: 'alert',
			feature: { en: 'Emergency alert', ar: 'تنبيه الطوارئ' } as L,
			intro: { en: 'A security guard sees an emergency and must warn everyone.', ar: 'موظف الأمن يلاحظ حالة طارئة وعليه تنبيه الجميع.' } as L,
			title: { en: 'An emergency', ar: 'حالة طارئة' } as L,
			steps: [
				{ en: 'Security dials the emergency number on an analogue phone.', ar: 'يطلب موظف الأمن رقم الطوارئ من هاتف تناظري.' },
				{ en: 'EVOA receives the event from the Mitel system.', ar: 'يستقبل EVOA الحدث من نظام Mitel.' },
				{ en: 'Phones, computers and email groups are alerted in under a second.', ar: 'تصل التنبيهات إلى الهواتف والحواسيب ومجموعات البريد في أقل من ثانية.' },
			] as L[],
		},
	],
} as const;
