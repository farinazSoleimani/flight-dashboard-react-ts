import { useState } from "react";
import type { Flight } from "../../types/flight";

interface Props {
  flight: Flight;
}

export default function FlightCard({ flight }: Props) {
  const [expanded, setExpanded] = useState(false);

  const srcDate = new Date(flight.src.time);
  const dstDate = new Date(flight.dst.time);

  const srcTime = srcDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const dstTime = dstDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const durationHours = Math.floor(
    (dstDate.getTime() - srcDate.getTime()) / 3600000,
  );

  const boardingHours = Math.floor(Number(flight.boarding) / 3600);

  const isEconomy = flight.class?.toLowerCase() === "economy";

  return (
    <div
      onClick={() => setExpanded((prev) => !prev)}
      className="
        relative
        overflow-hidden
        rounded-2xl
        bg-white
        shadow-md
        cursor-pointer
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      ">
      {isEconomy && (
        <div
          className="
            absolute
            top-5
            -left-9
            z-10
            w-32
            -rotate-45
            bg-red-600
            py-1
            text-center
            text-xs
            font-semibold
            text-white
          ">
          Economy
        </div>
      )}

      {expanded ? (
        <ExpandedView
          flight={flight}
          srcTime={srcTime}
          dstTime={dstTime}
          durationHours={durationHours}
          boardingHours={boardingHours}
        />
      ) : (
        <CollapsedView flight={flight} srcTime={srcTime} dstTime={dstTime} />
      )}
    </div>
  );
}

interface SharedProps {
  flight: Flight;
  srcTime: string;
  dstTime: string;
}
const truncateClass = "truncate overflow-hidden whitespace-nowrap";
function CollapsedView({ flight, srcTime, dstTime }: SharedProps) {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex h-14 items-center">
          <img
            src={flight.logoSrc}
            alt="airline"
            style={flight.logoStyle}
            className="max-h-12 max-w-30 object-contain shrink-0"
          />
        </div>

        <div className="grid flex-1 grid-cols-3 items-center gap-2">
          <div className="text-center min-w-0">
            {" "}
            <p
              title={flight.src.country}
              className="
    text-xs
    text-slate-400
    truncate
    overflow-hidden
    whitespace-nowrap
  ">
              {flight.src.country}
            </p>
            <p className="font-bold">{srcTime}</p>
            <p className="text-xs text-slate-400">
              {new Date(flight.src.time).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>

          <span className="text-center text-2xl">✈️</span>

          <div className="text-center min-w-0">
            <p
              title={flight.dst.country}
              className={`text-xs text-slate-400 ${truncateClass}`}>
              {flight.dst.country}
            </p>
            <p className="font-bold">{dstTime}</p>

            <p className="text-xs text-slate-400">
              {new Date(flight.dst.time).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-center">
        <span className="rounded-md border border-dashed px-6 py-1 text-xl font-bold">
          ${flight.price}
        </span>
      </div>
    </div>
  );
}

interface ExpandedProps extends SharedProps {
  durationHours: number;
  boardingHours: number;
}

function ExpandedView({
  flight,
  srcTime,
  dstTime,
  durationHours,
  boardingHours,
}: ExpandedProps) {
  return (
    <>
      <div className="p-6">
        <div className="grid grid-cols-3 items-center gap-4">
          <div className="text-center">
            <p className="text-xs text-slate-500">From</p>

            <p className="text-3xl font-bold">{flight.src.iso3}</p>

            <p
              title={flight.src.airline}
              className="
    text-sm
    text-slate-500
    truncate
    overflow-hidden
    whitespace-nowrap
  ">
              {flight.src.airline}
            </p>
          </div>

          <div className="text-center">
            <div className="flex items-center gap-2">
              <div className="h-px flex-1 bg-slate-300" />

              <span className="text-2xl">✈️</span>

              <div className="h-px flex-1 bg-slate-300" />
            </div>

            <div className="mt-3 inline-block rounded bg-slate-200 px-5 py-1 font-bold">
              ${flight.price}
            </div>
          </div>

          <div className="text-center">
            <p className="text-xs text-slate-500">To</p>

            <p className="text-3xl font-bold">{flight.dst.iso3}</p>

            <p className="text-sm text-slate-500">{flight.dst.airline}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-dashed" />

      <div className="p-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="font-bold">
              {srcTime} - {dstTime}
            </p>

            <p className="text-xs text-slate-500">Flight Time</p>
          </div>

          <div>
            <p className="font-bold">{durationHours}h</p>

            <p className="text-xs text-slate-500">Duration</p>
          </div>

          <div>
            <p className="font-bold">{boardingHours}h</p>

            <p className="text-xs text-slate-500">Boarding</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="font-bold">{flight.transfer ? "Yes" : "No"}</p>

            <p className="text-xs text-slate-500">Transfer</p>
          </div>

          <div>
            <p className="font-bold">{flight.gates}</p>

            <p className="text-xs text-slate-500">Gate</p>
          </div>

          <div>
            <p className="font-bold">{flight.seat}</p>

            <p className="text-xs text-slate-500">Seat</p>
          </div>
        </div>
      </div>
    </>
  );
}
