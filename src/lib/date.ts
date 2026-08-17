export function formatDate(
  date: string,
  options?: Intl.DateTimeFormatOptions
) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...options,
  }).format(new Date(date));
}

export function getEventDate(date: string) {
  const d = new Date(date);

  return {
    day: d.toLocaleString("en-IN", {
      day: "2-digit",
    }),

    month: d.toLocaleString("en-IN", {
      month: "short",
    }),
  };
}