/*
 * Motion reveal engine — progressive enhancement.
 *
 * Reveals every `[data-reveal]` element once it scrolls into view, using a
 * single shared IntersectionObserver. Once revealed, an element is unobserved
 * so scrolling back up never re-animates it.
 *
 * This module is deliberately scroll-listener-free: the light-blue backdrop
 * wash in BaseLayout.astro owns the single `window.addEventListener('scroll')`
 * on the site. All reveal work here runs on IntersectionObserver only.
 *
 * The hidden state itself lives in global.css, gated behind both `html.js`
 * (JavaScript is running) and `@media (prefers-reduced-motion: no-preference)`.
 * This script only flips `.is-revealed`; if it never runs, the CSS never hides
 * content, so every element remains fully visible.
 */

const prefersReduced =
	typeof window.matchMedia === 'function' &&
	window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

function revealAll(): void {
	for (const el of targets) el.classList.add('is-revealed');
}

if (targets.length === 0) {
	// Nothing to do.
} else if (prefersReduced || !('IntersectionObserver' in window)) {
	// Reduced motion or a browser without IntersectionObserver: show everything
	// immediately. The CSS `no-preference` gate already keeps these visible, but
	// this is a defensive no-op guarantee.
	revealAll();
} else {
	try {
		const observer = new IntersectionObserver(
			(entries, obs) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-revealed');
						obs.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
		);

		for (const el of targets) observer.observe(el);
	} catch {
		// If observer construction throws for any reason, never leave content hidden.
		revealAll();
	}
}
