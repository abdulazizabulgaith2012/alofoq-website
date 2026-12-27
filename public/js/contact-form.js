/**
 * Contact form behaviour: client-side validation + Web3Forms submission.
 * Localized messages are injected by the server-rendered form via data-messages.
 * Loaded as a plain static script (see ContactForm.astro).
 */
(function () {
	const form = document.getElementById('contact-form');
	if (!form) return;

	const MESSAGES = JSON.parse(form.dataset.messages || '{}');
	const statusEl = form.querySelector('[data-status]');
	const submitBtn = form.querySelector('[data-submit]');
	const configured = form.dataset.configured === 'true';

	// Ensure every error paragraph has an id so controls can reference it via aria-describedby.
	form.querySelectorAll('[data-error-for]').forEach((errorEl) => {
		if (!errorEl.id) errorEl.id = `cf-err-${errorEl.dataset.errorFor}`;
	});

	// Controls currently failing validation, in DOM order.
	const invalidFields = [];

	const setError = (fieldId, message) => {
		const errorEl = form.querySelector(`[data-error-for="${fieldId}"]`);
		if (!errorEl) return;
		const field = form.elements.namedItem(fieldId);
		if (message) {
			errorEl.textContent = message;
			errorEl.hidden = false;
			if (field) {
				field.setAttribute('aria-invalid', 'true');
				field.setAttribute('aria-describedby', errorEl.id);
				if (!invalidFields.includes(field)) invalidFields.push(field);
			}
		} else {
			errorEl.textContent = '';
			errorEl.hidden = true;
			if (field) {
				field.removeAttribute('aria-invalid');
				field.removeAttribute('aria-describedby');
				const at = invalidFields.indexOf(field);
				if (at !== -1) invalidFields.splice(at, 1);
			}
		}
	};

	const validate = () => {
		let valid = true;
		const name = form.elements.name;
		const email = form.elements.email;
		const phone = form.elements.phone;
		const message = form.elements.message;

		[
			['name', name],
			['email', email],
			['message', message],
		].forEach(([id, field]) => {
			if (!field.value.trim()) {
				setError(id, MESSAGES.required);
				valid = false;
			} else setError(id, '');
		});

		if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
			setError('email', MESSAGES.email);
			valid = false;
		}
		if (phone.value.trim() && !/^[+()\d\s-]{7,20}$/.test(phone.value.trim())) {
			setError('phone', MESSAGES.phone);
			valid = false;
		}
		return valid;
	};

	form.addEventListener('submit', async (event) => {
		event.preventDefault();
		if (!validate()) {
			const firstInvalid = Array.from(form.elements).find((el) => invalidFields.includes(el));
			if (firstInvalid) firstInvalid.focus();
			return;
		}

		if (!configured) {
			statusEl.textContent = MESSAGES.notConfigured;
			statusEl.className = 'text-sm font-medium text-amber-700';
			return;
		}

		submitBtn.disabled = true;
		statusEl.textContent = MESSAGES.sending;
		statusEl.className = 'text-sm font-medium text-muted';

		const data = Object.fromEntries(new FormData(form).entries());
		const payload = {
			access_key: form.dataset.accessKey,
			subject: 'New website enquiry — ALOFOQ CCTS',
			from_name: data.name,
			email: data.email,
			message: [
				`Name: ${data.name}`,
				data.company ? `Company: ${data.company}` : '',
				data.phone ? `Phone: ${data.phone}` : '',
				data.service ? `Service of interest: ${data.service}` : '',
				'',
				data.message,
			]
				.filter(Boolean)
				.join('\n'),
			_honey: data._honey || '',
		};

		try {
			const response = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});
			const result = await response.json();
			if (result.success) {
				form.reset();
				statusEl.textContent = MESSAGES.success;
				statusEl.className = 'text-sm font-medium text-emerald-700';
			} else {
				throw new Error(result.message || 'submit failed');
			}
		} catch {
			statusEl.textContent = MESSAGES.error;
			statusEl.className = 'text-sm font-medium text-[#c2402f]';
		} finally {
			submitBtn.disabled = false;
		}
	});
})();