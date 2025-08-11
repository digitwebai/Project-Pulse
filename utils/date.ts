
export const getWeekBoundaries = (date: Date) => {
    const d = new Date(date);
    d.setUTCHours(0, 0, 0, 0);
    const day = d.getUTCDay();
    // In UTC, Sunday is 0, Monday is 1. We want Monday to be the start of the week.
    const diff = d.getUTCDate() - day + (day === 0 ? -6 : 1); 
    const startOfWeek = new Date(d.setUTCDate(diff));

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setUTCDate(startOfWeek.getUTCDate() + 6);
    endOfWeek.setUTCHours(23, 59, 59, 999);

    return { startOfWeek, endOfWeek };
};
