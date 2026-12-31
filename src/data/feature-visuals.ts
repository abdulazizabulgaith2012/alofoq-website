import type { L } from '@/lib/locale';

/**
 * Small pictures for the feature cards on solution pages, in the same order as the
 * solution's `items`. Each one shows what the item's description says; rooms, names,
 * times and prices are example data. A page without an entry here shows plain text items.
 */
export type Visual =
	| { kind: 'rows'; title: L; rows: { cells: (L | string)[]; tone?: 'good' | 'bad' }[] }
	| { kind: 'board'; stats: { value: string; label: L }[]; agents: { name: L; state: L; free: boolean }[] }
	| { kind: 'alert'; title: L; line: L }
	| { kind: 'mobile'; title: L; actions: L[] }
	| { kind: 'chat'; lines: { mine?: boolean; text: L }[] }
	| { kind: 'hub'; centre: L; nodes: L[] }
	| { kind: 'wave'; title: L; time: string }
	| { kind: 'wake'; time: string; title: L; line: L }
	| { kind: 'photos'; photos: { file: string; label?: L }[] }
	| { kind: 'video'; places: L[] }
	| { kind: 'steps'; steps: L[] };

const room = (n: number): L => ({ en: `Room ${n}`, ar: `الغرفة ${n}` });
const same = (v: string): L => ({ en: v, ar: v });
const frontDesk: L = { en: 'Front desk', ar: 'مكتب الاستقبال' };
const housekeeping: L = { en: 'Housekeeping', ar: 'التدبير الفندقي' };
const roomService: L = { en: 'Room service', ar: 'خدمة الغرف' };
const reservations: L = { en: 'Reservations', ar: 'الحجوزات' };

export const FEATURE_VISUALS: Record<string, Visual[]> = {
	'mitel-enterprise-communications': [
		{
			kind: 'hub',
			centre: same('MiVoice Business'),
			nodes: [
				{ en: 'Voice', ar: 'الصوت' },
				{ en: 'Mobility', ar: 'التنقل' },
				{ en: 'Business apps', ar: 'تطبيقات الأعمال' },
			],
		},
		{
			kind: 'photos',
			photos: [
				{ file: 'mitel/mitel-6930.webp', label: { en: 'IP', ar: 'شبكي' } },
				{ file: 'telematrix-3300mwd5-ash.webp', label: { en: 'Analogue', ar: 'تناظري' } },
			],
		},
		{
			kind: 'rows',
			title: { en: 'Calls waiting', ar: 'مكالمات منتظرة' },
			rows: [
				{ cells: [reservations, '3'] },
				{ cells: [{ en: 'Customer service', ar: 'خدمة العملاء' }, '1'] },
				{ cells: [{ en: 'Support', ar: 'الدعم' }, '0'] },
			],
		},
		{ kind: 'photos', photos: [{ file: 'mitel/mitel-6970.webp' }] },
		{ kind: 'wave', title: { en: 'Recorded call', ar: 'مكالمة مسجلة' }, time: '04:12' },
		{
			kind: 'hub',
			centre: { en: 'Your phone system', ar: 'نظام هاتفك' },
			nodes: [{ en: 'Public network', ar: 'الشبكة العامة' }],
		},
		{
			kind: 'chat',
			lines: [
				{ text: { en: 'Is the Makkah team free?', ar: 'هل فريق مكة متاح؟' } },
				{ mine: true, text: { en: 'Yes, starting a meeting now', ar: 'نعم، نبدأ الاجتماع الآن' } },
			],
		},
		{ kind: 'photos', photos: [{ file: 'mitel/mitel-6905.webp' }, { file: 'mitel/mitel-6910.webp' }] },
	],
	'tiger-tms-hospitality-software': [
		{
			kind: 'chat',
			lines: [
				{ text: { en: 'Could I have two extra towels?', ar: 'هل يمكنني الحصول على منشفتين إضافيتين؟' } },
				{ mine: true, text: { en: 'Of course. Housekeeping is on the way.', ar: 'بالتأكيد. فريق التدبير الفندقي في الطريق.' } },
				{ text: { en: 'Thank you!', ar: 'شكرًا لك!' } },
			],
		},
		{
			kind: 'hub',
			centre: same('iLink'),
			nodes: [
				{ en: 'PMS', ar: 'إدارة الفندق' },
				{ en: 'Door locks', ar: 'أقفال الغرف' },
				{ en: 'Wi-Fi', ar: 'واي فاي' },
				{ en: 'Point of sale', ar: 'نقاط البيع' },
			],
		},
		{
			kind: 'rows',
			title: { en: 'Call charges', ar: 'رسوم المكالمات' },
			rows: [
				{ cells: [room(412), 'SAR 5.40'] },
				{ cells: [room(305), 'SAR 1.85'] },
				{ cells: [room(218), 'SAR 0.60'] },
			],
		},
		{ kind: 'wake', time: '06:30', title: { en: 'Wake-up call', ar: 'مكالمة استيقاظ' }, line: room(412) },
		{ kind: 'mobile', title: { en: 'Guest services', ar: 'خدمات النزلاء' }, actions: [housekeeping, roomService] },
	],
	'meeraapps-evoa-voice-operations': [
		{
			kind: 'rows',
			title: { en: 'Call records', ar: 'سجل المكالمات' },
			rows: [
				{ cells: [reservations, '12:05', 'SAR 5.40'] },
				{ cells: [frontDesk, '04:12', 'SAR 1.85'] },
				{ cells: [{ en: 'Sales', ar: 'المبيعات' }, '01:36', 'SAR 0.60'] },
			],
		},
		{
			kind: 'board',
			stats: [
				{ value: '3', label: { en: 'Calls waiting', ar: 'مكالمات منتظرة' } },
				{ value: '0:42', label: { en: 'Longest wait', ar: 'أطول انتظار' } },
			],
			agents: [
				{ name: { en: 'Sara', ar: 'سارة' }, state: { en: 'Available', ar: 'متاحة' }, free: true },
				{ name: { en: 'Omar', ar: 'عمر' }, state: { en: 'On a call', ar: 'في مكالمة' }, free: false },
			],
		},
		{ kind: 'alert', title: { en: 'Emergency call', ar: 'مكالمة طوارئ' }, line: room(412) },
		{ kind: 'mobile', title: room(412), actions: [frontDesk, housekeeping, roomService] },
		{
			kind: 'rows',
			title: { en: 'Wake-up calls', ar: 'مكالمات الاستيقاظ' },
			rows: [
				{ cells: [room(507), { en: 'Not made', ar: 'لم تُجرَ' }], tone: 'bad' },
				{ cells: [room(412), { en: 'Answered', ar: 'تم الرد' }], tone: 'good' },
				{ cells: [room(305), { en: 'Answered', ar: 'تم الرد' }], tone: 'good' },
			],
		},
	],
	'telematrix-hospitality-telephones': [
		{ kind: 'photos', photos: [{ file: 'telematrix-3300mwd5-ash.webp' }, { file: 'telematrix-3300mwd5-black.webp' }] },
		{ kind: 'photos', photos: [{ file: 'telematrix-3300lby-ash.webp' }, { file: 'telematrix-3300lby-black.webp' }] },
		{ kind: 'photos', photos: [{ file: 'telematrix-3300trm-side-ash.webp' }, { file: 'telematrix-3300trm-side-black.webp' }] },
		{
			kind: 'photos',
			photos: [
				{ file: 'telematrix-3300-faceplate-0.webp' },
				{ file: 'telematrix-3300-faceplate-5.webp' },
				{ file: 'telematrix-3300-faceplate-10.webp' },
			],
		},
	],
	'video-conferencing': [
		{
			kind: 'video',
			places: [
				{ en: 'Jeddah', ar: 'جدة' },
				{ en: 'Riyadh', ar: 'الرياض' },
				{ en: 'Makkah', ar: 'مكة المكرمة' },
				{ en: 'Madinah', ar: 'المدينة المنورة' },
			],
		},
		{
			kind: 'steps',
			steps: [
				{ en: 'Design', ar: 'التصميم' },
				{ en: 'Installation', ar: 'التركيب' },
				{ en: 'Integration', ar: 'التكامل' },
				{ en: 'Support', ar: 'الدعم' },
			],
		},
	],
};
