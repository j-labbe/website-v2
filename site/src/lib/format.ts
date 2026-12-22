const dayFormat = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
});
const isoDay = (date: Date) => date.toISOString().slice(0, 10);

/** "Dec 15, 2026" */
export const formatDate = (date: Date) => dayFormat.format(date);

/** "2026-12-15", for datetime attributes and the mono date column. */
export const formatIsoDay = isoDay;
