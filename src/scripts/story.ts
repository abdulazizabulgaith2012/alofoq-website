export type Cue =
	| [at: number, action: 'step', n: number]
	| [at: number, action: 'add' | 'del' | 'text', key: string, value: string]
	| [at: number, action: 'send', wire: string, ms: number, back?: boolean];

/** `start` sets the scene before the introduction; cue times count from its end. */
export type Moment = { length: number; start?: Cue[]; cues: Cue[] };

/** Time for the spotlight and the opening caption. */
const INTRO = 2800;

/** A conversation: signals go back and forth over the given wires until `end`. */
export const talk = (from: number, end: number, route: [string, boolean?][]): Cue[] => {
	const cues: Cue[] = [];
	for (let at = from, turn = 0; at < end; at += 900, turn++)
		for (const [wire, back] of route) cues.push([at, 'send', wire, 800, turn % 2 ? !back : !!back]);
	return cues;
};

/**
 * Plays the moments of a `Story.astro` drawing in turn while it is on screen; choosing one plays only
 * that. With reduced motion each moment jumps to its result.
 * `actors` names who lights up during each introduction.
 */
export function story(root: HTMLElement, moments: Record<string, Moment>, actors: Record<string, string>) {
	const scenes: Record<string, Moment> = {};
	for (const [id, { length, start = [], cues }] of Object.entries(moments))
		scenes[id] = {
			length: length + INTRO,
			// Every moment opens on a spotlight while the caption explains the situation.
			cues: [
				[0, 'step', -1],
				...start,
				[0, 'add', `spot-${id}`, 'live'],
				[500, 'add', actors[id], 'live'],
				...[[INTRO - 400, 'del', `spot-${id}`, 'live'] as Cue, ...cues.map(([at, ...rest]) => [at + INTRO, ...rest] as Cue)].sort((a, b) => a[0] - b[0]),
			],
		};

	const items = [...root.querySelectorAll<HTMLElement>('[data-moment]')];
	const toggle = root.querySelector<HTMLButtonElement>('.toggle')!;
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	const all = (key: string) => root.querySelectorAll<SVGElement>(`[data-k~="${key}"]`);
	const flying = new Set<Animation>();
	/** Undoes what the current moment changed. */
	let undo: (() => void)[] = [];

	const feature = root.querySelector<HTMLElement>('[data-feature]')!;
	const line = root.querySelector<HTMLElement>('[data-line]')!;
	const say = (el: HTMLElement, text: string) => {
		el.textContent = text;
		if (!still.matches) el.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 400, easing: 'ease-out' });
	};

	const stage = root.querySelector<HTMLElement>('.stage')!;
	let current = 0;
	let clock = 0;
	let next = 0; // index of the next cue
	let touring = true; // plays every moment in turn until the visitor chooses one
	let paused = false;
	let visible = false;
	let last = 0;
	let frame = 0;

	const send = (wire: string, ms: number, back = false) => {
		const path = root.querySelector<SVGPathElement>(`[data-wire="${wire}"]`)!;
		const length = path.getTotalLength();
		const dash = Math.min(24, length / 2);
		const period = length + dash * 2;
		const ends = [period + dash, period - length];
		if (back) ends.reverse();
		const animation = path.animate(
			ends.map((offset) => ({ strokeDasharray: `${dash} ${length + dash}`, strokeDashoffset: offset, opacity: 1 })),
			{ duration: ms, easing: 'ease-in-out' }
		);
		flying.add(animation);
		animation.onfinish = animation.oncancel = () => flying.delete(animation);
	};

	const apply = ([, action, ...args]: Cue) => {
		if (action === 'step') {
			const steps = items[current].querySelectorAll('.body li');
			const n = args[0] as number;
			steps.forEach((li, i) => li.classList.toggle('done', i <= n));
			say(line, n < 0 ? items[current].dataset.intro! : steps[n].textContent!);
		} else if (action === 'send') {
			if (!still.matches) send(...(args as [string, number, boolean?]));
		} else {
			const [key, value] = args as [string, string];
			for (const el of all(key)) {
				if (action === 'text') {
					const before = el.textContent;
					undo.unshift(() => (el.textContent = before));
					el.textContent = value;
				} else {
					undo.push(() => el.classList.remove(value));
					el.classList.toggle(value, action === 'add');
				}
			}
		}
	};

	const show = (index: number) => {
		current = index;
		clock = next = 0;
		root.dataset.current = items[index].dataset.moment;
		root.querySelectorAll<SVGElement>('[data-icon]').forEach((icon, i) => icon.classList.toggle('is-current', i === index));
		say(feature, items[index].dataset.featureName!);
		for (const animation of [...flying]) animation.cancel();
		for (const step of undo) step();
		undo = [];
		root.querySelectorAll('.done').forEach((el) => el.classList.remove('done'));
		items.forEach((item, i) => {
			item.classList.toggle('open', i === index);
			item.querySelector('button')!.setAttribute('aria-expanded', String(i === index));
		});
		const { cues } = scenes[items[index].dataset.moment!];
		if (still.matches) cues.forEach(apply);
		else apply(cues[next++]); // the introduction appears with the title
	};

	const sync = () => {
		const running = visible && !paused && !still.matches;
		root.classList.toggle('paused', !running);
		toggle.hidden = still.matches;
		toggle.classList.toggle('is-paused', paused);
		toggle.querySelector('span')!.textContent = (paused ? root.dataset.play : root.dataset.pause)!;
		for (const animation of flying) running ? animation.play() : animation.pause();
		cancelAnimationFrame(frame);
		if (running) {
			last = performance.now();
			frame = requestAnimationFrame(tick);
		}
	};

	const tick = (now: number) => {
		clock += Math.min(now - last, 100);
		last = now;
		const { cues, length } = scenes[items[current].dataset.moment!];
		while (next < cues.length && cues[next][0] <= clock) apply(cues[next++]);
		if (clock >= length) {
			if (touring && current < items.length - 1) show(current + 1);
			else {
				// Rest on the result. Play starts the tour again.
				paused = true;
				sync();
				return;
			}
		}
		frame = requestAnimationFrame(tick);
	};

	items.forEach((item, i) =>
		item.querySelector('button')!.addEventListener('click', () => {
			touring = paused = false;
			show(i);
			sync();
			const { top, bottom } = stage.getBoundingClientRect();
			if (top < 0 || bottom > innerHeight) stage.scrollIntoView();
		})
	);
	toggle.addEventListener('click', () => {
		paused = !paused;
		if (!paused && clock >= scenes[items[current].dataset.moment!].length) {
			touring = true;
			show((current + 1) % items.length);
		}
		sync();
	});
	still.addEventListener('change', () => {
		show(current);
		sync();
	});
	root.classList.add('ready');
	// Room for the longest moment, so nothing below moves when they change.
	const list = root.querySelector<HTMLElement>('.panel-list ol')!;
	new ResizeObserver(() => {
		const tallest = Math.max(...items.map((item) => item.querySelector('ul')!.scrollHeight));
		list.style.minHeight = `${items.reduce((sum, item) => sum + item.querySelector('h3')!.offsetHeight + 1, 1) + tallest}px`;
	}).observe(root);
	show(0);
	new IntersectionObserver(
		([entry]) => {
			visible = entry.isIntersecting;
			if (visible) root.classList.add('drawn');
			sync();
		},
		{ threshold: 0.6 }
	).observe(stage);
}
