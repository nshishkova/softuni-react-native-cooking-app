const DAY_NAMES = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

// "2026-12-14" in the phone's time zone (toISOString would use UTC and can give yesterday)
export const toDateKey = (date) => {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${date.getFullYear()}-${month}-${day}`;
};

export const addDays = (date, days) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);

    return result;
};

// Monday of the week that contains the date
export const startOfWeek = (date) => {
    const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const daysSinceMonday = (result.getDay() + 6) % 7;

    return addDays(result, -daysSinceMonday);
};

export const getWeekDays = (weekStart) =>
    Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));

export const getDayName = (date) => DAY_NAMES[date.getDay()];

export const getMonthTitle = (date) => `${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;

// "Monday, 14 December"
export const formatLongDate = (date) => {
    return `${WEEKDAY_NAMES[date.getDay()]}, ${date.getDate()} ${MONTH_NAMES[date.getMonth()]}`;
};

export const isToday = (date) => toDateKey(date) === toDateKey(new Date());
