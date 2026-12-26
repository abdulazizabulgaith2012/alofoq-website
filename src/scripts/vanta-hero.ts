/**
 * Lazy homepage hero background: Vanta Waves on brand navy (#0A1E46).
 *
 * Design constraints (see HANDOFF.md §8):
 * - Nothing loads until first paint is done (requestIdleCallback) so LCP is untouched.
 * - Three.js + Vanta are self-hosted under /vendor (version-pinned, no runtime CDN).
 * - prefers-reduced-motion, missing WebGL, or any load failure => the static
 *   navy gradient + dot texture (.band-page/.band-dots) simply remains visible.
 * - The canvas is decorative: the mount is aria-hidden and sits below the
 *   hero content (.shell z-10), so all interactions pass through untouched.
 */

const mount = document.querySelector<HTMLElement>('[data-vanta-hero]');

function webglAvailable(): boolean {
	try {
		const canvas = document.createElement('canvas');
		return Boolean(
			canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
		);
	} catch {
		return false;
	}
}

function loadScript(src: string): Promise<void> {
	return new Promise((resolve, reject) => {
		const script = document.createElement('script');
		script.src = src;
		script.async = true;
		script.onload = () => resolve();
		script.onerror = () => reject(new Error(`Failed to load ${src}`));
		document.head.appendChild(script);
	});
}

async function init(): Promise<void> {
	if (!mount) return;
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	if (!webglAvailable()) return;
	try {
		if (!(window as any).THREE) await loadScript('/vendor/three.r134.min.js');
		if (!(window as any).VANTA) await loadScript('/vendor/vanta.waves.min.js');
		const createWaves = (window as any).VANTA?.WAVES;
		if (typeof createWaves !== 'function') return;
		createWaves({
			el: mount,
			THREE: (window as any).THREE,
			mouseControls: true,
			touchControls: false,
			gyroControls: false,
			minHeight: 200,
			minWidth: 200,
			scale: 1.0,
			scaleMobile: 1.0,
			// Brand: navy field (#0A1E46) with dark royal facets — kept deep so
			// accent text stays readable (bright cyan facets washed it out).
			backgroundColor: 0x0a1e46,
			color: 0x14386e,
			shininess: 10,
			waveHeight: 9.0,
			waveSpeed: 0.55,
		});
	} catch {
		// Any failure leaves the static navy fallback in place — by design.
	}
}

if (mount) {
	const w = window as any;
	if (typeof w.requestIdleCallback === 'function') {
		w.requestIdleCallback(init, { timeout: 4000 });
	} else {
		setTimeout(init, 1200);
	}
}
