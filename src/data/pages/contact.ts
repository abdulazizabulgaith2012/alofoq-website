import type { L } from '@/lib/locale';

/** Contact page & form copy (both locales). */
export const CONTACT_PAGE = {
	title: { en: '*Contact* us', ar: '*اتصل* بنا' } satisfies L,
	subtitle: {
		en: 'Tell us about your requirement — our team responds to every enquiry.',
		ar: 'أخبرنا باحتياجك — يرد فريقنا على كل استفسار.',
	} satisfies L,
	infoTitle: { en: 'Company details', ar: 'بيانات الشركة' } satisfies L,
	mobileLabel: { en: 'Mobile', ar: 'الجوال' } satisfies L,
	officeLabel: { en: 'Office', ar: 'الهاتف المكتب' } satisfies L,
	emailLabel: { en: 'Email', ar: 'البريد الإلكتروني' } satisfies L,
	addressLabel: { en: 'Address', ar: 'العنوان' } satisfies L,
	form: {
		title: { en: 'Send an enquiry', ar: 'إرسال استفسار' } satisfies L,
		intro: {
			en: 'Share a few details and we will come back with practical options.',
			ar: 'شاركنا بعض التفاصيل وسنعود إليك بخيارات عملية.',
		} satisfies L,
		nameLabel: { en: 'Full name', ar: 'الاسم الكامل' } satisfies L,
		companyLabel: { en: 'Company / Property', ar: 'الشركة / المنشأة' } satisfies L,
		emailLabel: { en: 'Work Email', ar: 'بريد العمل' } satisfies L,
		phoneLabel: { en: 'Phone number', ar: 'رقم الهاتف' } satisfies L,
		serviceLabel: { en: 'Service of interest', ar: 'نوع الخدمة' } satisfies L,
		messageLabel: { en: 'Message', ar: 'تفاصيل الرسالة' } satisfies L,
		generalOption: { en: 'General enquiry', ar: 'استفسار عام' } satisfies L,
		otherOption: { en: 'Other', ar: 'أخرى' } satisfies L,
		requiredNote: { en: 'Fields marked * are required.', ar: 'الحقول المعلّمة بـ * مطلوبة.' } satisfies L,
		submit: { en: 'Send enquiry', ar: 'إرسال الاستفسار' } satisfies L,
		sending: { en: 'Sending…', ar: 'جارٍ الإرسال…' } satisfies L,
		success: {
			en: 'Thank you — your enquiry has been sent. We will respond shortly.',
			ar: 'شكرًا لك — تم إرسال استفسارك، وسنرد عليك قريبًا.',
		} satisfies L,
		error: {
			en: 'Something went wrong sending your enquiry. Please try again, or contact us directly by phone or email.',
			ar: 'تعذر إرسال استفسارك. حاول مجددًا، أو تواصل معنا مباشرة عبر الهاتف أو البريد الإلكتروني.',
		} satisfies L,
		notConfigured: {
			en: 'The online form is not connected yet. Please contact us directly by phone or email.',
			ar: 'نموذج التواصل الإلكتروني غير مفعّل بعد. يرجى التواصل معنا مباشرة عبر الهاتف أو البريد الإلكتروني.',
		} satisfies L,
		validation: {
			required: { en: 'This field is required.', ar: 'هذا الحقل مطلوب.' } satisfies L,
			email: { en: 'Please enter a valid email address.', ar: 'يرجى إدخال بريد إلكتروني صحيح.' } satisfies L,
			phone: { en: 'Please enter a valid phone number.', ar: 'يرجى إدخال رقم هاتف صحيح.' } satisfies L,
		},
	},
} as const;