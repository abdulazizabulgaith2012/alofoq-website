import type { L } from '@/lib/locale';

/**
 * Small pictures for the feature cards on solution pages, in the same order as the
 * solution's `items`. Each one shows what the item's description says; rooms, names,
 * times and prices are example data. TigerTMS pictures follow the guest, EVOA pictures follow
 * the operations team; keep the two pages visually distinct. A page without an entry here shows plain text items.
 */
export type Visual =
	| { kind: 'rows'; title: L; rows: { cells: (L | string)[] }[] }
	| { kind: 'board'; stats: { value: string; label: L }[]; agents: { name: L; state: L; free: boolean }[] }
	| { kind: 'alert'; title: L; line: L }
	| { kind: 'voice'; greetings: { lang: string; text: string }[] }
	| { kind: 'bridge'; centre: string; before: L[]; after: L[] }
	| { kind: 'bill'; title: L; lines: { label: L; value: string }[]; total: { label: L; value: string } }
	| { kind: 'alarm'; message: L }
	| { kind: 'services'; title: L; services: { icon: 'towels' | 'dining' | 'bed' | 'car'; label: L }[] }
	| { kind: 'qrcall'; scan: L; place: L; to: L; status: L; time: string }
	| { kind: 'spend'; title: L; rows: { label: L; value: string; share: number }[] }
	| { kind: 'attempts'; hours: string[]; rows: { room: L; /** Position on the time line, 0-100. */ tries: number[]; result: L; missed?: boolean }[] }
	| { kind: 'chat'; lines: { mine?: boolean; text: L }[] }
	| { kind: 'hub'; centre: L; nodes: L[] }
	| { kind: 'wave'; title: L; time: string }
	| { kind: 'photos'; photos: { file: string; label?: L }[] }
	| { kind: 'video'; places: L[] }
	| { kind: 'steps'; steps: L[] };

const room = (n: number): L => ({ en: `Room ${n}`, ar: `الغرفة ${n}` });
const same = (v: string): L => ({ en: v, ar: v });
const frontDesk: L = { en: 'Front desk', ar: 'مكتب الاستقبال' };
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
				{ file: 'mitel/mitel-6930w.webp', label: { en: 'IP', ar: 'شبكي' } },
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
		{ kind: 'photos', photos: [{ file: 'mitel/mitel-6907.webp' }, { file: 'mitel/mitel-6910.webp' }] },
	],
	'tiger-tms-hospitality-software': [
		{
			kind: 'voice',
			greetings: [
				{ lang: 'en', text: 'How can I help?' },
				{ lang: 'ar', text: 'كيف يمكنني مساعدتك؟' },
				{ lang: 'fr', text: 'Puis-je vous aider ?' },
			],
		},
		{
			kind: 'bridge',
			centre: 'iLink',
			before: [
				{ en: 'PMS', ar: 'إدارة الفندق' },
				{ en: 'PBX', ar: 'مقسم الهاتف' },
				{ en: 'Point of sale', ar: 'نقاط البيع' },
			],
			after: [
				{ en: 'Door locks', ar: 'أقفال الغرف' },
				{ en: 'Wi-Fi', ar: 'واي فاي' },
				same('IPTV'),
			],
		},
		{
			kind: 'bill',
			title: { en: 'Room 412 phone bill', ar: 'فاتورة هاتف الغرفة 412' },
			lines: [
				{ label: { en: 'Local calls', ar: 'مكالمات محلية' }, value: 'SAR 1.20' },
				{ label: { en: 'International', ar: 'مكالمات دولية' }, value: 'SAR 5.40' },
			],
			total: { label: { en: 'Total', ar: 'الإجمالي' }, value: 'SAR 6.60' },
		},
		{ kind: 'alarm', message: { en: 'Good morning! It’s half past six.', ar: 'صباح الخير! الساعة السادسة والنصف.' } },
		{
			kind: 'services',
			title: { en: 'What would you like?', ar: 'ماذا تحتاج؟' },
			services: [
				{ icon: 'towels', label: { en: 'Towels', ar: 'مناشف' } },
				{ icon: 'dining', label: { en: 'Dining', ar: 'طعام' } },
				{ icon: 'bed', label: { en: 'Cleaning', ar: 'تنظيف' } },
				{ icon: 'car', label: { en: 'Taxi', ar: 'سيارة أجرة' } },
			],
		},
	],
	'meeraapps-evoa-voice-operations': [
		{
			kind: 'spend',
			title: { en: 'Call costs by department', ar: 'تكلفة المكالمات حسب القسم' },
			rows: [
				{ label: reservations, value: 'SAR 1,240', share: 100 },
				{ label: frontDesk, value: 'SAR 860', share: 69 },
				{ label: { en: 'Sales', ar: 'المبيعات' }, value: 'SAR 410', share: 33 },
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
		{
			kind: 'qrcall',
			scan: { en: 'Scan to call', ar: 'امسح للاتصال' },
			place: room(412),
			to: frontDesk,
			status: { en: 'Connected', ar: 'متصل' },
			time: '00:08',
		},
		{
			kind: 'attempts',
			hours: ['06:00', '06:30', '07:00'],
			rows: [
				{ room: room(507), tries: [50], result: { en: 'Not made', ar: 'لم تُجرَ' }, missed: true },
				{ room: room(412), tries: [25, 42], result: { en: 'Answered', ar: 'تم الرد' } },
				{ room: room(305), tries: [75], result: { en: 'Answered', ar: 'تم الرد' } },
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
