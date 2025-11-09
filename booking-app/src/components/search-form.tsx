"use client";

import { FormEvent, useState } from "react";

type TripType = "stays" | "flights" | "experiences";

const tripTypes: { id: TripType; label: string }[] = [
  { id: "stays", label: "Stays" },
  { id: "flights", label: "Flights" },
  { id: "experiences", label: "Experiences" },
];

export function SearchForm() {
  const [tripType, setTripType] = useState<TripType>("stays");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real app this would route to search results with filters applied.
  };

  return (
    <div className="w-full rounded-3xl bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl md:p-8">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-slate-100/80 p-2 text-sm font-medium text-slate-600">
        {tripTypes.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTripType(id)}
            className={`flex-1 rounded-xl py-2 transition ${
              tripType === id
                ? "bg-white text-slate-900 shadow shadow-slate-900/5"
                : "hover:text-slate-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <form
        onSubmit={handleSubmit}
        className="mt-6 grid gap-4 md:grid-cols-[2fr,repeat(3,minmax(0,1fr)),auto] md:items-end"
      >
        <label className="group flex flex-col gap-1 text-sm font-medium text-slate-500">
          Destination
          <input
            type="text"
            name="destination"
            placeholder="Where to?"
            required
            className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </label>
        <label className="group flex flex-col gap-1 text-sm font-medium text-slate-500">
          Check in
          <input
            type="date"
            name="checkIn"
            className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </label>
        <label className="group flex flex-col gap-1 text-sm font-medium text-slate-500">
          Check out
          <input
            type="date"
            name="checkOut"
            className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </label>
        <label className="group flex flex-col gap-1 text-sm font-medium text-slate-500">
          Guests
          <select
            name="guests"
            defaultValue="2"
            className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          >
            {[1, 2, 3, 4, 5, 6].map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="h-12 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 text-sm font-semibold tracking-wide text-white shadow-lg shadow-blue-500/30 transition hover:from-blue-600 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        >
          Search {tripType}
        </button>
      </form>
      <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <span className="inline-flex h-6 items-center rounded-full bg-slate-100 px-2 text-xs font-semibold text-blue-600">
          {tripType === "stays" ? "Best rate guarantee" : "Flexible fares"}
        </span>
        Free cancellation on most bookings · Earn 2x Voyage points this month
      </p>
    </div>
  );
}
