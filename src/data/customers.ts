/**
 * Documented customer names.
 * - The 18 names from the company profile (page 8), plus two added on client instruction.
 * - `logo` paths point to /assets/images/clients/. Sources: logos extracted from the
 *   company's own profile PDF (page 8) where identifiable, and public brand marks taken
 *   from each brand's Wikipedia infobox (Marriott, Hyatt, Jumeirah, Sofitel, Holiday Inn,
 *   Clarion, Millennium) where the profile provided none.
 * - Names without a verified logo render as clean text tiles.
 */
export type Customer = { name: string; logo?: string; scale?: number };

export const CUSTOMERS: Customer[] = [
	{ name: 'Makkah Hotel and Towers', logo: '/assets/images/clients/makkah-header-logo.webp', scale: 2.55 },
	{ name: 'M Al Dana by Millennium', logo: '/assets/images/clients/millennium.webp' },
	{ name: 'Holiday Inn – Al Aziziah', logo: '/assets/images/clients/holiday-inn.svg', scale: 2.55 },
	{ name: 'Address Jabal Omar Makkah', logo: '/assets/images/clients/address-jabal-omar-makkah.svg' },
	{ name: 'Jumeirah Jabal Omar', logo: '/assets/images/clients/jumeirah.webp' },
	{ name: 'Andorra Village', logo: '/assets/images/clients/andorra-village.png', scale: 2.55 },
	{ name: 'Clarion Hotel Jeddah Airport', logo: '/assets/images/clients/clarion.svg', scale: 2.55 },
	{ name: 'Comfort Inn Hotel King Road', logo: '/assets/images/clients/comfort-inn-king-road.svg', scale: 2.55 },
	{ name: 'Comfort Inn Hotel Al Olaya', logo: '/assets/images/clients/comfort-inn-al-olaya.svg', scale: 2.55 },
	{ name: 'Anjum Hotel', logo: '/assets/images/clients/anjum-hotel.svg', scale: 2.55 },
	{ name: 'Jabal Omar Marriott', logo: '/assets/images/clients/marriott.svg' },
	{ name: 'Jabal Omar Hilton and Convention Centre', logo: '/assets/images/clients/hilton-convention.webp', scale: 2.55 },
	{ name: 'Jabal Omar Hilton Suites', logo: '/assets/images/clients/hilton-suites.webp', scale: 2.55 },
	{ name: 'DoubleTree by Hilton Jabal Omar', logo: '/assets/images/clients/doubletree.svg', scale: 2.55 },
	{ name: 'Jabal Omar Conrad Makkah', logo: '/assets/images/clients/conrad.svg' },
	{ name: 'Jabal Omar Hyatt Regency', logo: '/assets/images/clients/hyatt.svg' },
	{ name: 'Sheraton Hotel Jabal El Kaaba', logo: '/assets/images/clients/sheraton.webp', scale: 2.55 },
	{ name: 'Hilton Garden Inn – Al Khobar', logo: '/assets/images/clients/hilton-garden-inn.svg' },
	// Added on client instruction (2026-12-20):
	{ name: 'Rotana Jabal Omar Makkah', logo: '/assets/images/clients/rotana.svg' },
	{ name: 'Sofitel Jabal Omar Makkah', logo: '/assets/images/clients/sofitel.svg' },
];
