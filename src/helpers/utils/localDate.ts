export class LocalDate {
  private constructor(private readonly date: Date) {}

  /* ========= FACTORY ========= */

  static of(year: number, month: number, day: number): LocalDate {
    return new LocalDate(new Date(year, month - 1, day));
  }

  static now(): LocalDate {
    const now = new Date();
    return LocalDate.of(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate()
    );
  }

  static ofEpochDay(epochDay: number): LocalDate {
    const date = new Date(1970, 0, 1);
    date.setDate(date.getDate() + epochDay);
    return new LocalDate(date);
  }

  static parseFromCustomFormat(dateString: string): LocalDate {
    const [day, monthNameWithYear] = dateString.split(' ');
    const [monthName, year] = monthNameWithYear.split(',');

    const months: Record<string, number> = {
      January: 1, February: 2, March: 3, April: 4, May: 5, June: 6,
      July: 7, August: 8, September: 9, October: 10, November: 11, December: 12
    };

    return LocalDate.of(
        parseInt(year.trim(), 10),
        months[monthName],
        parseInt(day, 10)
    );
  }

  /* ========= GETTERS ========= */

  get year(): number {
    return this.date.getFullYear();
  }

  get month(): number {
    return this.date.getMonth() + 1;
  }

  get day(): number {
    return this.date.getDate();
  }

  get monthName(): string {
    return new Intl.DateTimeFormat('en-US', { month: 'long' }).format(
        new Date(this.year, this.month - 1, 1)
    );
  }

  /* ========= ARITHMETIC ========= */

  plusDays(days: number): LocalDate {
    const d = new Date(this.date);
    d.setDate(d.getDate() + days);
    return new LocalDate(d);
  }

  minusDays(days: number): LocalDate {
    return this.plusDays(-days);
  }

  plusYears(years: number): LocalDate {
    const d = new Date(this.date);
    d.setFullYear(d.getFullYear() + years);
    return new LocalDate(d);
  }

  minusYears(years: number): LocalDate {
    return this.plusYears(-years);
  }

  /* ========= EPOCH ========= */

  toEpochDay(): number {
    const utcDate = Date.UTC(this.year, this.month - 1, this.day);
    const epoch = Date.UTC(1970, 0, 1);
    return Math.floor((utcDate - epoch) / (24 * 60 * 60 * 1000));
  }

  /* ========= COMPARISON ========= */

  isBefore(other: LocalDate): boolean {
    return this.date.getTime() < other.date.getTime();
  }

  isAfter(other: LocalDate): boolean {
    return this.date.getTime() > other.date.getTime();
  }

  isEqual(other: LocalDate): boolean {
    return this.toEpochDay() === other.toEpochDay();
  }

  /* ========= UTILS ========= */

  clone(): LocalDate {
    return new LocalDate(new Date(this.date));
  }

  toString(): string {
    return `${this.year}-${this.month.toString().padStart(2, '0')}-${this.day
        .toString()
        .padStart(2, '0')}`;
  }
}