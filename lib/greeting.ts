/** Hero greetings (Thai, Chinese, English), swapped for a New Year version around each of the three New Years. */
export type Greetings = readonly [string, string, string];

const NEW_YEAR: Greetings = ['สวัสดีปีใหม่', '新年快樂', 'Happy New Year'];
const LUNAR_NEW_YEAR: Greetings = ['สุขสันต์วันตรุษจีน', '新年快樂', 'Happy Lunar New Year'];
const SONGKRAN: Greetings = ['สุขสันต์วันสงกรานต์', '潑水節快樂', 'Happy Songkran'];

// First day of the lunar year to the Lantern Festival on day 15.
// A table, not Intl's `chinese` calendar: ICU puts 2027 a day late, because that new moon falls just before midnight.
const LUNAR: readonly (readonly [string, string])[] = [
	['2027-02-06', '2027-02-20'],
	['2028-01-26', '2028-02-09'],
	['2029-02-13', '2029-02-27'],
	['2030-02-03', '2030-02-17'],
	['2031-01-23', '2031-02-06'],
];

/** The seasonal greetings for the visitor's local date, or null on an ordinary day. */
export function seasonalGreetings(date: Date): Greetings | null {
	const monthDay = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
	const day = `${date.getFullYear()}-${monthDay}`;

	if (monthDay === '12-31' || monthDay <= '01-15') return NEW_YEAR;
	if (LUNAR.some(([first, last]) => day >= first && day <= last)) return LUNAR_NEW_YEAR;
	if (monthDay >= '04-13' && monthDay <= '04-15') return SONGKRAN;
	return null;
}
