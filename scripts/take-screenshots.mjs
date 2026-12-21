import puppeteer from 'puppeteer-core';
import path from 'node:path';

const BASE = 'http://localhost:4322';
const OUT = 'C:\\Users\\Abdulaziz\\Desktop\\ALOFOQ Website\\screenshots';

// [route, output file name]
const PAGES = [
	['/', 'en-home'],
	['/about', 'en-about'],
	['/services', 'en-services'],
	['/solutions', 'en-solutions'],
	['/solutions/mitel-enterprise-communications', 'en-solutions-mitel-enterprise-communications'],
	['/solutions/tiger-tms-hospitality-software', 'en-solutions-tiger-tms-hospitality-software'],
	['/solutions/telematrix-hospitality-telephones', 'en-solutions-telematrix-hospitality-telephones'],
	['/solutions/wireless-microwave-networks', 'en-solutions-wireless-microwave-networks'],
	['/solutions/video-conferencing', 'en-solutions-video-conferencing'],
	['/customers', 'en-customers'],
	['/contact', 'en-contact'],
	['/industries/hospitality', 'en-industries-hospitality'],
	['/industries/enterprise', 'en-industries-enterprise'],
	['/404.html', 'en-404'],
	['/ar', 'ar-home'],
	['/ar/about', 'ar-about'],
	['/ar/services', 'ar-services'],
	['/ar/solutions', 'ar-solutions'],
	['/ar/solutions/mitel-enterprise-communications', 'ar-solutions-mitel-enterprise-communications'],
	['/ar/solutions/tiger-tms-hospitality-software', 'ar-solutions-tiger-tms-hospitality-software'],
	['/ar/solutions/telematrix-hospitality-telephones', 'ar-solutions-telematrix-hospitality-telephones'],
	['/ar/solutions/wireless-microwave-networks', 'ar-solutions-wireless-microwave-networks'],
	['/ar/solutions/video-conferencing', 'ar-solutions-video-conferencing'],
	['/ar/customers', 'ar-customers'],
	['/ar/contact', 'ar-contact'],
	['/ar/industries/hospitality', 'ar-industries-hospitality'],
	['/ar/industries/enterprise', 'ar-industries-enterprise'],
	['/ar/404', 'ar-404'],
];

const browser = await puppeteer.launch({
	executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
	headless: true,
	args: [
		'--no-sandbox',
		'--disable-dev-shm-usage',
		'--hide-scrollbars',
		'--force-color-profile=srgb',
		'--font-render-hinting=none',
	],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const [route, name] of PAGES) {
	const url = BASE + route;
	try {
		await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
	} catch (err) {
		console.error(`goto failed for ${route}: ${err.message}`);
		continue;
	}

	// Wait for webfonts, then walk the page so lazy images load, then return to top.
	await page.evaluate(() => document.fonts.ready);
	await page.evaluate(async () => {
		const delay = (ms) => new Promise((r) => setTimeout(r, ms));
		const step = Math.floor(window.innerHeight * 0.75);
		const total = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
		for (let y = 0; y <= total; y += step) {
			window.scrollTo({ top: y, behavior: 'instant' });
			await delay(90);
		}
		window.scrollTo({ top: 0, behavior: 'instant' });
		await delay(200);
	});

	// Ensure every <img> is finished (loaded or failed).
	await page.evaluate(async () => {
		await Promise.all(
			Array.from(document.images).map((img) =>
				img.complete
					? Promise.resolve()
					: new Promise((resolve) => {
							img.addEventListener('load', resolve, { once: true });
							img.addEventListener('error', resolve, { once: true });
							setTimeout(resolve, 15000);
						}),
			),
		);
	});

	// Let wash transitions settle back to the unscrolled state.
	await sleep(700);

	await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
	console.log(`OK ${name}`);
}

await browser.close();
console.log('DONE');
