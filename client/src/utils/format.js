export const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);

export const shortDate = (value) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" })
    .format(new Date(value));

export const monthLabel = (value) =>
  new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" })
    .format(new Date(`${value}-01T00:00:00`));
