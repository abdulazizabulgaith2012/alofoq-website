/**
 * Fluid-smoke page background — in-house replacement for the static
 * light-blue page wash (body::before / body::after).
 *
 * Why in-house: the AIDesigner runtime we were shown loads its effect from a
 * third-party CDN, phone-homes to a license API on every page view, and stamps
 * a "Made in AIDesigner" badge on the page without a paid key (verified
 * 2026-12-26). This module is self-contained, brand-tuned, dependency-free.
 *
 * Design contract:
 * - Lazy-initialized on idle; the static wash stays visible until the first
 *   rendered frame, then `html.smoke-on` fades the wash layers out.
 * - prefers-reduced-motion, missing WebGL, shader failure, or context loss
 *   => the wash simply remains (progressive enhancement, zero risk).
 * - Canvas: fixed, inset-0, z-index -2, pointer-events none, aria-hidden.
 * - Perf budget: ~30 fps cap, DPR capped (1.5 desktop / 1.25 coarse pointer),
 *   one-time resolution degrade if the first second is slow, no work while
 *   the tab is hidden (rAF pauses; dt clamped so time never jumps).
 * - Scroll progress feeds uDepth so blues deepen toward the page bottom,
 *   mirroring the old --wash-deep behavior.
 */

const TIME_SPEED = 0.07;   // shader-time units per second (calm drift)
const SCALE = 1.35;        // noise frequency — LARGE soft features (review: fine marble = noisy)
const WARP = 0.67;         // domain-warp amount
const RISE = 0.42;         // upward drift, shader units/sec
const SWIRL = 0.23;        // rotational warp
const CONTRAST = 0.9;      // density shaping (soft curve keeps smoke pale)
const SOFTNESS = 0.59;     // thin smoke lifts toward white (text safety)
const MOUSE = 0.35;        // pointer influence on the warp domain

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uDepth;

const float SCALE = ${SCALE.toFixed(2)};
const float WARP = ${WARP.toFixed(2)};
const float RISE = ${RISE.toFixed(2)};
const float SWIRL = ${SWIRL.toFixed(2)};
const float CONTRAST = ${CONTRAST.toFixed(2)};
const float SOFTNESS = ${SOFTNESS.toFixed(2)};
const float MOUSE = ${MOUSE.toFixed(2)};

// --- simplex noise 2D (Ashima Arts / Ian McEwan, public-domain port) ---
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
	const vec4 C = vec4(0.211324865405187, 0.366025403784439,
		-0.577350269189626, 0.024390243902439);
	vec2 i = floor(v + dot(v, C.yy));
	vec2 x0 = v - i + dot(i, C.xx);
	vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
	vec4 x12 = x0.xyxy + C.xxzz;
	x12.xy -= i1;
	i = mod289(i);
	vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
	vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
	m = m * m;
	m = m * m;
	vec3 x = 2.0 * fract(p * C.www) - 1.0;
	vec3 h = abs(x) - 0.5;
	vec3 ox = floor(x + 0.5);
	vec3 a0 = x - ox;
	m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
	vec3 g;
	g.x = a0.x * x0.x + h.x * x0.y;
	g.yz = a0.yz * x12.xz + h.yz * x12.yw;
	return 130.0 * dot(m, g);
}

const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);

float fbm(vec2 p) {
	float f = 0.0;
	float a = 0.5;
	for (int i = 0; i < 4; i++) {
		f += a * snoise(p);
		p = ROT * p * 2.02;
		a *= 0.5;
	}
	return f;
}

void main() {
	vec2 uv = gl_FragCoord.xy / uRes.y;
	vec2 p = uv * SCALE;

	// Subtle pointer parallax on the sampling domain.
	p += uMouse * MOUSE;

	// Slow drift: veils travel sideways, smoke rises.
	vec2 flow = vec2(uTime * 0.45, uTime);

	// Two-level domain warping — the "fluid" look.
	vec2 q = vec2(
		fbm(p + flow * 0.10),
		fbm(p + vec2(5.2, 1.3) - flow * 0.07)
	);
	vec2 r = vec2(
		fbm(p + WARP * q + vec2(1.7, 9.2) + flow * 0.14),
		fbm(p + WARP * q + vec2(8.3, 2.8) - flow * 0.11)
	);

	// Swirl: rotate the domain by the warp field.
	float ang = (r.x - r.y) * SWIRL * 3.0;
	float ca = cos(ang);
	float sa = sin(ang);
	mat2 rot = mat2(ca, -sa, sa, ca);

	float f = fbm(rot * (p + 0.9 * r) - vec2(0.0, uTime * RISE));

	// Density + contrast shaping (soft curve — most of the field stays near white).
	float d = f * 0.5 + 0.5;
	d = clamp((d - 0.50) * CONTRAST + 0.50, 0.0, 1.0);

	// Brand palette: white -> ice -> soft blue; deep accent only at rare peaks.
	vec3 col = vec3(1.0);
	col = mix(col, vec3(0.86, 0.91, 0.97), smoothstep(0.25, 0.75, d));
	col = mix(col, vec3(0.58, 0.76, 0.92), smoothstep(0.62, 0.98, d));
	col = mix(col, vec3(0.10, 0.45, 0.78), smoothstep(0.90, 1.00, d) * 0.35);

	// Softness: thin smoke lifts back toward white — keeps body text crisp.
	col = mix(col, vec3(1.0), (1.0 - d) * 0.9);

	// Scroll depth: blues deepen toward the page bottom (old --wash-deep role).
	col = mix(col, col * vec3(0.90, 0.94, 1.0), uDepth * 0.6);

	gl_FragColor = vec4(col, 1.0);
}
`;

function webglAvailable(): boolean {
	try {
		const c = document.createElement('canvas');
		return Boolean(c.getContext('webgl'));
	} catch {
		return false;
	}
}

export function initSmokeBackground(): void {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	if (!webglAvailable()) return;

	let raf = 0;
	const bail = () => {
		cancelAnimationFrame(raf);
		canvas.remove();
	};

	const canvas = document.createElement('canvas');
	canvas.setAttribute('aria-hidden', 'true');
	Object.assign(canvas.style, {
		position: 'fixed',
		inset: '0',
		width: '100%',
		height: '100%',
		zIndex: '-2',
		pointerEvents: 'none',
		opacity: '0',
		transition: 'opacity 0.9s ease',
	});
	document.body.appendChild(canvas);

	const gl = canvas.getContext('webgl', {
		alpha: false,
		antialias: false,
		depth: false,
		stencil: false,
		powerPreference: 'low-power',
		failIfMajorPerformanceCaveat: true,
	}) as WebGLRenderingContext | null;
	if (!gl) return bail();

	const compile = (type: number, src: string): WebGLShader | null => {
		const s = gl.createShader(type);
		if (!s) return null;
		gl.shaderSource(s, src);
		gl.compileShader(s);
		if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
			console.warn('[smoke-bg] shader compile failed:', gl.getShaderInfoLog(s));
			gl.deleteShader(s);
			return null;
		}
		return s;
	};
	const vs = compile(gl.VERTEX_SHADER, VERT);
	const fs = compile(gl.FRAGMENT_SHADER, FRAG);
	if (!vs || !fs) return bail();
	const prog = gl.createProgram();
	if (!prog) return bail();
	gl.attachShader(prog, vs);
	gl.attachShader(prog, fs);
	gl.linkProgram(prog);
	if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
		console.warn('[smoke-bg] link failed:', gl.getProgramInfoLog(prog));
		return bail();
	}
	gl.useProgram(prog);

	// Fullscreen triangle.
	const buf = gl.createBuffer();
	gl.bindBuffer(gl.ARRAY_BUFFER, buf);
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
	const aPos = gl.getAttribLocation(prog, 'aPos');
	gl.enableVertexAttribArray(aPos);
	gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

	const uRes = gl.getUniformLocation(prog, 'uRes');
	const uTime = gl.getUniformLocation(prog, 'uTime');
	const uMouse = gl.getUniformLocation(prog, 'uMouse');
	const uDepth = gl.getUniformLocation(prog, 'uDepth');

	// --- state ---
	const coarse = window.matchMedia('(pointer: coarse)').matches;
	let dprCap = coarse ? 1.25 : 1.5;
	let resScale = 1; // may degrade once
	let elapsed = 0;
	let lastTs = 0;
	let lastRender = 0;
	let frames = 0;
	let frameMsSum = 0;
	let degraded = false;
	let started = false;
	const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
	let depth = 0;
	const FRAME_MS = 1000 / 30; // ~30 fps cap — smoke is slow; save the GPU

	if (!coarse) {
		window.addEventListener(
			'pointermove',
			(e) => {
				mouse.tx = e.clientX / window.innerWidth - 0.5;
				mouse.ty = 0.5 - e.clientY / window.innerHeight;
			},
			{ passive: true }
		);
	}

	canvas.addEventListener('webglcontextlost', (e) => {
		e.preventDefault();
		document.documentElement.classList.remove('smoke-on');
		cancelAnimationFrame(raf);
		canvas.remove();
	});

	const tick = (ts: number) => {
		raf = requestAnimationFrame(tick);
		if (document.hidden) {
			lastTs = ts;
			return;
		}
		if (!lastTs) lastTs = ts;
		if (ts - lastRender < FRAME_MS) return;
		const dt = Math.min(ts - lastTs, 100); // clamp after tab-away
		lastTs = ts;
		lastRender = ts;

		elapsed += (dt / 1000) * TIME_SPEED;
		mouse.x += (mouse.tx - mouse.x) * 0.06;
		mouse.y += (mouse.ty - mouse.y) * 0.06;

		const max = document.documentElement.scrollHeight - window.innerHeight;
		const targetDepth = max > 0 ? Math.min(1, window.scrollY / max) : 0;
		depth += (targetDepth - depth) * 0.05;

		const w = Math.max(1, Math.round(window.innerWidth * dprCap * resScale));
		const h = Math.max(1, Math.round(window.innerHeight * dprCap * resScale));
		if (canvas.width !== w || canvas.height !== h) {
			canvas.width = w;
			canvas.height = h;
			gl.viewport(0, 0, w, h);
		}

		gl.uniform2f(uRes, w, h);
		gl.uniform1f(uTime, elapsed);
		gl.uniform2f(uMouse, mouse.x, mouse.y);
		gl.uniform1f(uDepth, depth);
		gl.drawArrays(gl.TRIANGLES, 0, 3);

		if (!started) {
			started = true;
			canvas.style.opacity = '1';
			document.documentElement.classList.add('smoke-on');
		} else if (!degraded) {
			// One-shot auto-degrade: if the first second is slow, drop resolution.
			frames++;
			frameMsSum += dt;
			if (frames >= 30) {
				if (frameMsSum / frames > 40) {
					resScale = 0.72;
					dprCap = Math.max(1, dprCap * 0.72);
				}
				degraded = true;
			}
		}
	};

	raf = requestAnimationFrame(tick);
}

// Auto-init on idle — this module is imported once by BaseLayout, so the
// smoke background is site-wide. Before the first rendered frame the static
// wash remains visible, so this is a pure progressive enhancement.
const kick = () => initSmokeBackground();
const w = window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void };
if (typeof w.requestIdleCallback === 'function') {
	w.requestIdleCallback(kick, { timeout: 3000 });
} else {
	setTimeout(kick, 800);
}
