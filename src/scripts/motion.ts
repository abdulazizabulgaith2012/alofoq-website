/* Scroll reveals and pointer-led effects. Styles are in styles/motion.css. */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

const onScroll = () => root.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (!calm) {
	// Only content still below the screen is hidden, so nothing visible ever blinks out.
	const targets = document.querySelectorAll<HTMLElement>(
		'main h2, main section:not(.hero, .page-hero) .lead, .prose p, .items li, .cards > li, .rows li, .logos li, .journey li, .points li, .stage, .evoa, .copy, .pair figure, .room figure, .partner > img, .credential > a, .cta .phone, .cta .btn'
	);
	const observer = new IntersectionObserver(
		(entries) => {
			entries
				.filter((entry) => entry.isIntersecting)
				.forEach(({ target }, i) => {
					(target as HTMLElement).style.setProperty('--delay', `${Math.min(i * 50, 400)}ms`);
					target.classList.add('in');
					observer.unobserve(target);
				});
		},
		{ rootMargin: '0px 0px -7% 0px' }
	);
	for (const el of targets) {
		// Rows contain their own headings; avoid animating a parent and child twice.
		if (el.parentElement?.closest('.reveal') || el.getBoundingClientRect().top < innerHeight) continue;
		el.classList.add('reveal');
		observer.observe(el);
	}

	document.querySelectorAll<HTMLElement>('.process li').forEach((li, i) => li.style.setProperty('--n', String(i)));

	// Photo and phone lean slightly with the mouse.
	if (matchMedia('(hover: hover)').matches)
		for (const [area, selector] of [
			['.hero', '.hero-photo img'],
			['.stage', '[data-phone]'],
		]) {
			const box = document.querySelector<HTMLElement>(area);
			const el = box?.querySelector<HTMLElement>(selector);
			if (!box || !el) continue;
			const set = (x: number, y: number) => {
				el.style.setProperty('--px', x.toFixed(3));
				el.style.setProperty('--py', y.toFixed(3));
			};
			box.addEventListener('pointermove', (e) => {
				const r = box.getBoundingClientRect();
				set((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
			});
			box.addEventListener('pointerleave', () => set(0, 0));
		}

	// iLink: redraw the lines at real pixel size so the moving signal keeps its shape.
	const svg = document.querySelector<SVGSVGElement>('.ilink svg');
	if (svg) {
		const lines = [...svg.querySelectorAll('path')];
		const signals = lines.map((line) => {
			const signal = line.cloneNode() as SVGPathElement;
			signal.classList.add('signal');
			signal.setAttribute('pathLength', '100');
			signal.addEventListener('animationend', () => signal.classList.remove('run'));
			svg.append(signal);
			return signal;
		});
		// Without a viewBox the drawing has no fixed proportions, so it cannot push its box taller.
		svg.removeAttribute('viewBox');
		new ResizeObserver(() => {
			const { clientWidth: w, clientHeight: h } = svg;
			[...lines, ...signals].forEach((path, i) => {
				const y = (h * ((i % lines.length) + 0.5)) / lines.length;
				path.removeAttribute('vector-effect');
				path.setAttribute('d', `M0 ${h / 2} C${w * 0.55} ${h / 2} ${w * 0.45} ${y} ${w} ${y}`);
			});
		}).observe(svg);
		const run = (signal: SVGPathElement, delay: number, times: number) => {
			signal.style.setProperty('--delay', `${delay}ms`);
			signal.style.setProperty('--times', String(times));
			signal.classList.add('run');
		};
		new IntersectionObserver(
			([entry], o) => {
				if (!entry.isIntersecting) return;
				signals.forEach((signal, i) => run(signal, 500 + i * 140, 2));
				o.disconnect();
			},
			{ threshold: 0.4 }
		).observe(svg);
		document.querySelectorAll('.ilink li').forEach((li, i) => li.addEventListener('pointerenter', () => run(signals[i], 0, 1)));
	}
}
