"use client";

import { useState, useEffect } from "react";

interface Age {
  years: number | null;
  months: number | null;
  days: number | null;
}

interface Errors {
  day?: string;
  month?: string;
  year?: string;
  form?: string;
}

const AnimatedNumber = ({ value }: { value: number | null }) => {
  const [displayValue, setDisplayValue] = useState<number | null>(null);

  useEffect(() => {
    if (value === null) {
      setDisplayValue(null);
      return;
    }

    let start = 0;
    const end = value;
    const duration = 1000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutExpo
      const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      const current = Math.floor(easedProgress * end);
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return (
    <span className="text-purple-500 italic">
      {displayValue === null ? "--" : displayValue}
    </span>
  );
};

export default function Home() {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [age, setAge] = useState<Age>({ years: null, months: null, days: null });
  const [errors, setErrors] = useState<Errors>({});

  const validate = () => {
    const newErrors: Errors = {};
    const d = parseInt(day);
    const m = parseInt(month);
    const y = parseInt(year);
    const today = new Date();
    const currentYear = today.getFullYear();

    if (!day) newErrors.day = "This field is required";
    else if (isNaN(d) || d < 1 || d > 31) newErrors.day = "Must be a valid day";

    if (!month) newErrors.month = "This field is required";
    else if (isNaN(m) || m < 1 || m > 12) newErrors.month = "Must be a valid month";

    if (!year) newErrors.year = "This field is required";
    else if (isNaN(y)) newErrors.year = "Must be a valid year";
    else if (y > currentYear) newErrors.year = "Must be in the past";

    if (Object.keys(newErrors).length === 0) {
      const birthDate = new Date(y, m - 1, d);
      if (
        birthDate.getFullYear() !== y ||
        birthDate.getMonth() !== m - 1 ||
        birthDate.getDate() !== d
      ) {
        newErrors.day = "Must be a valid date";
      } else if (birthDate > today) {
        newErrors.year = "Must be in the past";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateAge = () => {
    if (!validate()) return;

    const today = new Date();
    const birthDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge({ years, months, days });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calculateAge();
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-[840px] rounded-2xl rounded-br-[100px] bg-white p-6 shadow-sm md:p-14 lg:rounded-br-[200px]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-8 md:gap-0">
          <div className="flex gap-4 md:gap-8">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="day"
                className={`text-xs font-bold tracking-[0.2em] uppercase ${
                  errors.day ? "text-red-400" : "text-grey-500"
                }`}
              >
                Day
              </label>
              <input
                type="text"
                id="day"
                placeholder="DD"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                className={`w-20 rounded-lg border px-4 py-3 text-xl font-extrabold focus:border-purple-500 focus:outline-none md:w-40 md:text-3xl ${
                  errors.day ? "border-red-400" : "border-grey-200"
                }`}
              />
              {errors.day && (
                <span className="text-[10px] italic text-red-400 font-normal">
                  {errors.day}
                </span>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="month"
                className={`text-xs font-bold tracking-[0.2em] uppercase ${
                  errors.month ? "text-red-400" : "text-grey-500"
                }`}
              >
                Month
              </label>
              <input
                type="text"
                id="month"
                placeholder="MM"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className={`w-20 rounded-lg border px-4 py-3 text-xl font-extrabold focus:border-purple-500 focus:outline-none md:w-40 md:text-3xl ${
                  errors.month ? "border-red-400" : "border-grey-200"
                }`}
              />
              {errors.month && (
                <span className="text-[10px] italic text-red-400 font-normal">
                  {errors.month}
                </span>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="year"
                className={`text-xs font-bold tracking-[0.2em] uppercase ${
                  errors.year ? "text-red-400" : "text-grey-500"
                }`}
              >
                Year
              </label>
              <input
                type="text"
                id="year"
                placeholder="YYYY"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className={`w-20 rounded-lg border px-4 py-3 text-xl font-extrabold focus:border-purple-500 focus:outline-none md:w-40 md:text-3xl ${
                  errors.year ? "border-red-400" : "border-grey-200"
                }`}
              />
              {errors.year && (
                <span className="text-[10px] italic text-red-400 font-normal">
                  {errors.year}
                </span>
              )}
            </div>
          </div>

          <div className="relative flex items-center justify-center py-10 md:justify-end">
            <div className="h-[1px] w-full bg-grey-200"></div>
            <button
              type="submit"
              className="absolute flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-purple-500 transition-colors hover:bg-off-black md:h-24 md:w-24"
              aria-label="Calculate Age"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="46"
                height="44"
                viewBox="0 0 46 44"
                className="scale-75 md:scale-100"
              >
                <g fill="none" stroke="#FFF" strokeWidth="2">
                  <path d="M1 22.019C8.333 21.686 23 25.616 23 44M23 44V0M45 22.019C37.667 21.686 23 25.616 23 44" />
                </g>
              </svg>
            </button>
          </div>
        </form>

        <div className="flex flex-col text-[15vw] font-extrabold italic leading-[1.1] md:text-8xl">
          <div>
            <AnimatedNumber value={age.years} /> years
          </div>
          <div>
            <AnimatedNumber value={age.months} /> months
          </div>
          <div>
            <AnimatedNumber value={age.days} /> days
          </div>
        </div>
      </div>
    </main>
  );
}

