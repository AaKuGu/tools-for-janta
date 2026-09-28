"use client";

import { useMemo, useState } from "react";

import CalculatorShell from "@/components/calculator/CalculatorShell";
import DateInput from "@/components/calculator/DateInput";
import ResultExplainer from "@/components/calculator/ResultExplainer";

type DateParts = {
  year: number;
  month: number;
  day: number;
};

function getTodayString() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function parseDate(value: string): DateParts | null {
  if (!value) return null;

  const parts = value.split("-");

  if (parts.length !== 3) {
    return null;
  }

  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);

  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return null;
  }

  return {
    year,
    month,
    day,
  };
}

function daysInMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function compareDates(a: DateParts, b: DateParts) {
  if (a.year !== b.year) {
    return a.year - b.year;
  }

  if (a.month !== b.month) {
    return a.month - b.month;
  }

  return a.day - b.day;
}

function addToBirthDate(
  birth: DateParts,
  years: number,
  months: number,
): DateParts {
  const totalMonths = birth.month - 1 + years * 12 + months;

  const year = birth.year + Math.floor(totalMonths / 12);

  const monthIndex = ((totalMonths % 12) + 12) % 12;

  const month = monthIndex + 1;

  const day = Math.min(birth.day, daysInMonth(year, month));

  return {
    year,
    month,
    day,
  };
}

function differenceInDays(from: DateParts, to: DateParts) {
  const start = Date.UTC(from.year, from.month - 1, from.day);

  const end = Date.UTC(to.year, to.month - 1, to.day);

  return Math.floor((end - start) / 86_400_000);
}

function formatNumber(value: number) {
  return value.toLocaleString();
}

function formatReadableDate(date: DateParts) {
  const utcDate = new Date(Date.UTC(date.year, date.month - 1, date.day));

  return utcDate.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function calculateAge(birth: DateParts, target: DateParts) {
  if (compareDates(birth, target) > 0) {
    return null;
  }

  let years = target.year - birth.year;

  let yearCandidate = addToBirthDate(birth, years, 0);

  if (compareDates(yearCandidate, target) > 0) {
    years -= 1;

    yearCandidate = addToBirthDate(birth, years, 0);
  }

  let months = 0;

  while (months < 11) {
    const nextCandidate = addToBirthDate(birth, years, months + 1);

    if (compareDates(nextCandidate, target) <= 0) {
      months += 1;
    } else {
      break;
    }
  }

  const monthCandidate = addToBirthDate(birth, years, months);

  const days = differenceInDays(monthCandidate, target);

  const totalDays = differenceInDays(birth, target);

  const totalMonths = years * 12 + months;

  return {
    years,
    months,
    days,
    totalDays,
    totalMonths,
  };
}

export default function AgeCalculator() {
  const today = getTodayString();

  const [birthDate, setBirthDate] = useState("2000-01-01");

  const [targetDate, setTargetDate] = useState(today);

  const calculation = useMemo(() => {
    const birth = parseDate(birthDate);
    const target = parseDate(targetDate);

    if (!birth || !target) {
      return null;
    }

    const age = calculateAge(birth, target);

    if (!age) {
      return null;
    }

    return {
      ...age,
      birth,
      target,
    };
  }, [birthDate, targetDate]);

  const birthIsAfterTarget = useMemo(() => {
    const birth = parseDate(birthDate);
    const target = parseDate(targetDate);

    if (!birth || !target) {
      return false;
    }

    return compareDates(birth, target) > 0;
  }, [birthDate, targetDate]);

  const ageResult = calculation
    ? `${calculation.years} years, ${calculation.months} months, ${calculation.days} days`
    : "—";

  const formula =
    calculation === null
      ? undefined
      : `${formatReadableDate(calculation.birth)} → ${formatReadableDate(
          calculation.target,
        )}`;

  const explanation =
    calculation === null
      ? birthIsAfterTarget
        ? "The date of birth must be earlier than the date you are calculating the age on."
        : "Choose a valid date of birth and calculation date."
      : `Someone born on ${formatReadableDate(
          calculation.birth,
        )} is ${calculation.years} years, ${calculation.months} months, and ${calculation.days} days old on ${formatReadableDate(
          calculation.target,
        )}.`;

  return (
    <div>
      <CalculatorShell
        explainer={
          <ResultExplainer
            title="Exact age"
            result={ageResult}
            formula={formula}
            explanation={explanation}
          >
            {calculation && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Total months
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {formatNumber(calculation.totalMonths)}
                  </p>
                </div>

                <div className="bg-[var(--surface)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Total days
                  </p>

                  <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {formatNumber(calculation.totalDays)}
                  </p>
                </div>
              </div>
            )}
          </ResultExplainer>
        }
      >
        <p className="mb-7 text-sm leading-6 text-[var(--text-secondary)]">
          Enter your date of birth and the date you want to calculate your age
          on.
        </p>

        <div className="space-y-7">
          {/* DATE OF BIRTH */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
              Date of birth
            </label>

            <DateInput
              value={birthDate}
              onChange={setBirthDate}
              max={targetDate}
            />
          </div>

          {/* AGE ON DATE */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
              Calculate age on
            </label>

            <DateInput
              value={targetDate}
              onChange={setTargetDate}
              min={birthDate}
            />

            <button
              type="button"
              onClick={() => setTargetDate(today)}
              className="
                ml-0 mt-3
                border border-[var(--border)]
                bg-white
                px-4 py-2
                text-sm font-semibold
                text-[var(--text-primary)]
                transition-all duration-200
                hover:border-[var(--brand)]
                hover:text-[var(--brand)]
                sm:ml-3 sm:mt-0
              "
            >
              Today
            </button>
          </div>

          {birthIsAfterTarget && (
            <p className="text-sm font-medium text-[var(--danger)]">
              Date of birth cannot be after the calculation date.
            </p>
          )}
        </div>
      </CalculatorShell>
    </div>
  );
}
