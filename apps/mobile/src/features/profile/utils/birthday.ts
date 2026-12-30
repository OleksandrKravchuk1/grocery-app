// The form keeps a birthday as "YYYY-MM-DD"; the date picker needs a Date in local time.
export function toBirthdayDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

export function toBirthdayValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** The same age limits as in profileFormSchema. */
export function getBirthdayRange(now = new Date()) {
  return {
    start: new Date(now.getFullYear() - 120, 0, 1),
    end: new Date(now.getFullYear() - 13, 11, 31),
  };
}
