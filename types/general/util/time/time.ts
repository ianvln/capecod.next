import type { Messages } from "../../../../i18n";
import type { OpeningHour, OpeningHourByDate } from "../../../../api/openinghours";

export enum Day {
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday,
    Sunday
}

export const DAYS: Day[] = [Day.Monday, Day.Tuesday, Day.Wednesday, Day.Thursday, Day.Friday, Day.Saturday, Day.Sunday];

export const DAY_KEYS: Record<Day, keyof Messages['days']> = {
    [Day.Monday]: 'monday',
    [Day.Tuesday]: 'tuesday',
    [Day.Wednesday]: 'wednesday',
    [Day.Thursday]: 'thursday',
    [Day.Friday]: 'friday',
    [Day.Saturday]: 'saturday',
    [Day.Sunday]: 'sunday'
}

export const SHOP_TIME_ZONE = 'Europe/Brussels';

const WEEKDAYS: Record<string, Day> = {
    Mon: Day.Monday, Tue: Day.Tuesday, Wed: Day.Wednesday, Thu: Day.Thursday,
    Fri: Day.Friday, Sat: Day.Saturday, Sun: Day.Sunday
};

export interface ShopTime {
    day: Day;
    minutes: number;
    dateISO: string;
}

/** Current weekday and minutes since midnight in the shop's time zone, regardless of the visitor's. */
export const getShopTime = (date: Date = new Date()): ShopTime => {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: SHOP_TIME_ZONE,
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hourCycle: 'h23'
    }).formatToParts(date);
    const get = (type: Intl.DateTimeFormatPartTypes) => parts.find(p => p.type === type)?.value ?? '';

    return {
        day: WEEKDAYS[get('weekday')],
        minutes: Number(get('hour')) * 60 + Number(get('minute')),
        dateISO: `${get('year')}-${get('month')}-${get('day')}`
    };
}

const toMinutes = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
}

const isOpenDay = (hour: OpeningHour): hour is Required<OpeningHour> =>
    !hour.isClosed && !!hour.startTime && !!hour.endTime;

export type OpenStatus =
    | { open: true; closesAt: string }
    | { open: false; next?: { day: Day; time: string; daysAhead: number } };

export const getOpenStatus = (
    hours: Record<Day, OpeningHour>,
    now: ShopTime,
    openingHoursByDate: readonly OpeningHourByDate[] = []
): OpenStatus => {
    const hoursByDate = new Map(openingHoursByDate.map(hour => [hour.dateISO, hour]));
    const getHoursForDate = (dateISO: string, day: Day): OpeningHour =>
        hoursByDate.get(dateISO) ?? hours[day];
    const today = getHoursForDate(now.dateISO, now.day);

    if (isOpenDay(today)) {
        if (now.minutes >= toMinutes(today.startTime) && now.minutes < toMinutes(today.endTime)) {
            return { open: true, closesAt: today.endTime };
        }
        if (now.minutes < toMinutes(today.startTime)) {
            return { open: false, next: { day: now.day, time: today.startTime, daysAhead: 0 } };
        }
    }

    for (let daysAhead = 1; daysAhead <= 7; daysAhead++) {
        const day = ((now.day + daysAhead) % 7) as Day;
        const date = new Date(`${now.dateISO}T12:00:00Z`);
        date.setUTCDate(date.getUTCDate() + daysAhead);
        const dateISO = date.toISOString().slice(0, 10);
        const hour = getHoursForDate(dateISO, day);
        if (isOpenDay(hour)) {
            return { open: false, next: { day, time: hour.startTime, daysAhead } };
        }
    }

    return { open: false };
}
