import { Locale } from "../i18n";
import { Day } from "../types/general/util/time/time";

export interface OpeningHour {
    isClosed?: boolean;
    startTime?: string;
    endTime?: string;
}

export interface OpeningHourByDate {
    date: Record<Locale, string>;
    dateISO: string;
    isClosed?: boolean;
    startTime?: string;
    endTime?: string;
}

export const OPENING_HOURS: Record<Day, OpeningHour> = {
    [Day.Monday]: { startTime: '09:00', endTime: '18:00' },
    [Day.Tuesday]: { isClosed: true },
    [Day.Wednesday]: { isClosed: true },
    [Day.Thursday]: { startTime: '09:00', endTime: '18:00' },
    [Day.Friday]: { startTime: '09:00', endTime: '18:00' },
    [Day.Saturday]: { startTime: '09:00', endTime: '18:00' },
    [Day.Sunday]: { startTime: '09:00', endTime: '18:00' }
}

export const OPENING_HOURS_BY_DATE_XMAS_BREAK_1: OpeningHourByDate[] = [
    //{ date: { nl: 'Zondag 17 december', fr: 'Dimanche 17 décembre' }, dateISO: '2026-12-17', isClosed: true },
    { date: { nl: 'Maandag 21 december', fr: 'Lundi 21 décembre' }, dateISO: '2026-12-21', startTime: '09:00', endTime: '18:00' },
    { date: { nl: 'Dinsdag 22 december', fr: 'Mardi 22 décembre' }, dateISO: '2026-12-22', startTime: '09:00', endTime: '18:00' },
    { date: { nl: 'Woensdag 23 december', fr: 'Mercredi 23 décembre' }, dateISO: '2026-12-23', startTime: '09:00', endTime: '13:00' },
    { date: { nl: 'Donderdag 24 december', fr: 'Jeudi 24 décembre' }, dateISO: '2026-12-24', startTime: '09:00', endTime: '18:00' },
    { date: { nl: 'Vrijdag 25 december', fr: 'Vendredi 25 décembre' }, dateISO: '2026-12-25', startTime: '09:00', endTime: '12:00' },
    { date: { nl: 'Zaterdag 26 december', fr: 'Samedi 26 décembre' }, dateISO: '2026-12-26', startTime: '09:00', endTime: '18:00' },
    { date: { nl: 'Zondag 27 december', fr: 'Dimanche 27 décembre' }, dateISO: '2026-12-27', startTime: '09:00', endTime: '18:00' }
];

export const OPENING_HOURS_BY_DATE_XMAS_BREAK_2: OpeningHourByDate[] = [
    //{ date: { nl: 'Zondag 17 december', fr: 'Dimanche 17 décembre' }, dateISO: '2026-12-17', isClosed: true },
    { date: { nl: 'Maandag 28 december', fr: 'Lundi 28 décembre' }, dateISO: '2026-12-28', startTime: '09:00', endTime: '18:00' },
    { date: { nl: 'Dinsdag 29 december', fr: 'Mardi 29 décembre' }, dateISO: '2026-12-29', startTime: '09:00', endTime: '18:00' },
    { date: { nl: 'Woensdag 30 december', fr: 'Mercredi 30 décembre' }, dateISO: '2026-12-30', startTime: '09:00', endTime: '13:00' },
    { date: { nl: 'Donderdag 31 december', fr: 'Jeudi 31 décembre' }, dateISO: '2026-12-31', startTime: '09:00', endTime: '18:00' },
    { date: { nl: 'Vrijdag 1 januari', fr: 'Vendredi 1er janvier' }, dateISO: '2027-01-01', startTime: '09:00', endTime: '12:00' },
    { date: { nl: 'Zaterdag 2 januari', fr: 'Samedi 2 janvier' }, dateISO: '2027-01-02', startTime: '09:00', endTime: '18:00' },
    { date: { nl: 'Zondag 3 januari', fr: 'Dimanche 3 janvier' }, dateISO: '2027-01-03', startTime: '09:00', endTime: '18:00' }
];
