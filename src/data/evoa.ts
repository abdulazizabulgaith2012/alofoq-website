import type { L } from '@/lib/locale';

/**
 * Copy for the EVOA emergency demo. Behaviour follows meeraapps.com/call-accounting:
 * Mitel emergency events reach wallboards, Mitel 6900 phones, the desktop notifier and email,
 * with acknowledgement on every surface. Room, figures and calls are example data.
 */
export const EVOA_DEMO = {
	title: { en: 'One emergency, *every screen*', ar: 'طارئ واحد، *على كل شاشة*' },
	body: {
		en: 'When someone calls for help, EVOA alerts the wallboard, Mitel phones, desktops and email together, and shows everyone when a colleague has responded.',
		ar: 'عند طلب المساعدة، تنبّه منصة EVOA لوحة المراقبة وهواتف Mitel وأجهزة المكتب والبريد معًا، ويرى الجميع متى استجاب أحد الزملاء.',
	},
	link: { en: 'Explore EVOA', ar: 'تعرّف على EVOA' },
	label: { en: 'Try an EVOA emergency alert', ar: 'جرّب تنبيه طوارئ من EVOA' },
	/** Button and status line for each step. */
	steps: {
		calm: {
			button: { en: 'Start an emergency call', ar: 'ابدأ مكالمة طوارئ' },
			status: { en: 'Press the button and watch every screen.', ar: 'اضغط الزر وشاهد كل الشاشات.' },
		},
		alert: {
			button: { en: 'Acknowledge', ar: 'تأكيد الاستلام' },
			status: { en: 'Room 412 needs help. Every screen has the alert.', ar: 'الغرفة 412 تطلب المساعدة. وصل التنبيه إلى كل الشاشات.' },
		},
		ack: {
			button: { en: 'Start again', ar: 'ابدأ من جديد' },
			status: { en: 'The whole team can see that someone is responding.', ar: 'يرى الفريق كله أن أحدهم يستجيب.' },
		},
	} as Record<'calm' | 'alert' | 'ack', { button: L; status: L }>,
	emergency: { en: 'Emergency call', ar: 'مكالمة طوارئ' },
	place: { en: 'Room 412, fourth floor', ar: 'الغرفة 412، الطابق الرابع' },
	room: { en: 'Room 412', ar: 'الغرفة 412' },
	acknowledged: { en: 'Acknowledged', ar: 'تم التأكيد' },
	responder: { en: 'Front desk is responding', ar: 'مكتب الاستقبال يستجيب' },
	board: [
		{ label: { en: 'Calls waiting', ar: 'مكالمات منتظرة' }, value: '3' },
		{ label: { en: 'Agents available', ar: 'موظفون متاحون' }, value: '5' },
		{ label: { en: 'Longest wait', ar: 'أطول انتظار' }, value: '0:42' },
	] as { label: L; value: string }[],
	records: { en: 'Call records', ar: 'سجل المكالمات' },
	/** Extension, duration, cost. */
	calls: [
		['2014', '04:12', 'SAR 1.85'],
		['3107', '01:36', 'SAR 0.60'],
		['2208', '12:05', 'SAR 5.40'],
	],
	mail: { en: 'Duty managers', ar: 'مديرو المناوبة' },
	mailCalm: { en: 'No new email', ar: 'لا توجد رسائل جديدة' },
	surfaces: {
		board: { en: 'Wallboard', ar: 'لوحة المراقبة' },
		phone: { en: 'Mitel phone', ar: 'هاتف Mitel' },
		desktop: { en: 'Desktop', ar: 'جهاز المكتب' },
		mail: { en: 'Email', ar: 'البريد' },
	} as Record<'board' | 'phone' | 'desktop' | 'mail', L>,
	note: { en: 'Illustration with example data.', ar: 'رسم توضيحي ببيانات افتراضية.' },
};
