export const isValidName = (name: string): boolean => name.trim().length >= 3;

export const isValidPhone = (phone: string): boolean => /^\d{9,}$/.test(phone);

export const isUnavailableSunday = (date: Date, specialty: string): boolean =>
  date.getDay() === 0 && specialty !== "Urgencia dental";

const weekdays = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "setiembre", "octubre", "noviembre", "diciembre"];

export const formatDayLong = (date: Date): string =>
  `${weekdays[date.getDay()] ?? ""} ${date.getDate()} de ${months[date.getMonth()] ?? ""}`;

export const dateKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export const dateFromKey = (key: string): Date => {
  const [yearText, monthText, dayText] = key.split("-");
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  return new Date(year, month - 1, day);
};