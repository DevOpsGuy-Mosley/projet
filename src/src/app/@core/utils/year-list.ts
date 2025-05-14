export const yearsList = () => {
  const currentYear = new Date().getFullYear();
  const years: number[] = [];
  for (let year = currentYear; year >= 2020; year--) {
    years.push(year);
  }
  return years;
};

export const SubsequentYearsList = () => {
  const currentYear = new Date().getFullYear();
  const years: number[] = [];
  for (let year = currentYear; year >= 2025; year--) {
    years.push(year);
  }
  return years;
};

export const getLastNYears = (n: number): number[] => {
  const years: number[] = [];
  const generator = infiniteYearsBackwards();
  for (let i = 0; i < n; i++) {
    years.push(generator.next().value);
  }
  return years;
};

export const getNextYears = (n: number): number[] => {
  const years: number[] = [];
  const generator = infiniteYearsNextwards();
  for (let i = 0; i < n; i++) {
    years.push(generator.next().value);
  }
  return years;
};

export function* infiniteYearsBackwards(): Generator<number> {
  let year = new Date().getFullYear();
  while (true) {
    yield year--;
  }
}

export function* infiniteYearsNextwards(): Generator<number> {
  let year = new Date().getFullYear();
  while (true) {
    yield year++;
  }
}

export const getMonthNames = (locale = "en-US"): string[] => {
  return Array.from({ length: 12 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { month: "long" }).format(
      new Date(2000, i),
    ),
  );
};
