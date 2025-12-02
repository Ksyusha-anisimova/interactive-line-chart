export function formatDate(raw: string): string {
    if (!raw) return "";

    if (raw.includes("W")) {
        const [year, weekStr] = raw.split("-W");
        const week = Number(weekStr);
        return `Week ${week}`;
    }

    const d = new Date(raw);
    if (isNaN(d.getTime())) return raw;

    const month = d.toLocaleString("en", { month: "short" });
    return `${month} ${d.getDate()}`;
}
