"use client";

import { useMemo, useState } from "react";

type AgeResult = {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  totalDays: number;
  nextBirthdayDays: number;
};

function parseDate(value: string) {
  if (!value) return null;

  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) return null;

  return new Date(Date.UTC(year, month - 1, day, 12));
}

function daysBetween(start: Date, end: Date) {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  return Math.floor((end.getTime() - start.getTime()) / millisecondsPerDay);
}

function calculateAge(birthDate: Date, targetDate: Date): AgeResult | null {
  if (birthDate > targetDate) return null;

  let years = targetDate.getUTCFullYear() - birthDate.getUTCFullYear();

  let months = targetDate.getUTCMonth() - birthDate.getUTCMonth();

  let days = targetDate.getUTCDate() - birthDate.getUTCDate();

  if (days < 0) {
    months--;

    const previousMonthLastDay = new Date(
      Date.UTC(targetDate.getUTCFullYear(), targetDate.getUTCMonth(), 0),
    ).getUTCDate();

    days += previousMonthLastDay;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = daysBetween(birthDate, targetDate);
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;

  let nextBirthdayYear = targetDate.getUTCFullYear();

  let nextBirthday = new Date(
    Date.UTC(
      nextBirthdayYear,
      birthDate.getUTCMonth(),
      birthDate.getUTCDate(),
      12,
    ),
  );

  if (nextBirthday < targetDate) {
    nextBirthdayYear++;

    nextBirthday = new Date(
      Date.UTC(
        nextBirthdayYear,
        birthDate.getUTCMonth(),
        birthDate.getUTCDate(),
        12,
      ),
    );
  }

  const nextBirthdayDays = daysBetween(targetDate, nextBirthday);

  return {
    years,
    months,
    days,
    totalMonths,
    totalWeeks,
    totalDays,
    nextBirthdayDays,
  };
}

function getTodayString() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("2000-01-01");
  const [targetDate, setTargetDate] = useState(getTodayString());

  const result = useMemo(() => {
    const birth = parseDate(birthDate);
    const target = parseDate(targetDate);

    if (!birth || !target) return null;

    return calculateAge(birth, target);
  }, [birthDate, targetDate]);

  return (
    <section className="tool-card">
      <div className="tool-grid tool-grid-2">
        <label className="tool-label">
          <span>Date of birth</span>

          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="tool-input"
          />
        </label>

        <label className="tool-label">
          <span>Calculate age on</span>

          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="tool-input"
          />
        </label>
      </div>

      {!result ? (
        <div className="result-box">
          <p className="result-description">
            Enter a valid date of birth that is not later than the calculation
            date.
          </p>
        </div>
      ) : (
        <>
          <div className="result-box">
            <p className="result-label">Your exact age</p>

            <p className="result-value">
              {result.years} years, {result.months} months, {result.days} days
            </p>
          </div>

          <div className="tool-grid tool-grid-2 mt-5">
            <div className="info-card">
              <p className="result-label">Total months</p>
              <p className="mt-1 text-2xl font-semibold">
                {result.totalMonths.toLocaleString()}
              </p>
            </div>

            <div className="info-card">
              <p className="result-label">Total weeks</p>
              <p className="mt-1 text-2xl font-semibold">
                {result.totalWeeks.toLocaleString()}
              </p>
            </div>

            <div className="info-card">
              <p className="result-label">Total days</p>
              <p className="mt-1 text-2xl font-semibold">
                {result.totalDays.toLocaleString()}
              </p>
            </div>

            <div className="info-card">
              <p className="result-label">Days until next birthday</p>

              <p className="mt-1 text-2xl font-semibold">
                {result.nextBirthdayDays.toLocaleString()}
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
