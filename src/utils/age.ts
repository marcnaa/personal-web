// Keep in sync with "birthDate" in index.html. Month is 1-based.
const BIRTH = { year: 2007, month: 10, day: 29 };

export function getAge(today = new Date()): number {
  const month = today.getMonth() + 1;
  const hadBirthday = month > BIRTH.month || (month === BIRTH.month && today.getDate() >= BIRTH.day);
  return today.getFullYear() - BIRTH.year - (hadBirthday ? 0 : 1);
}
