import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getFlights, getUsername, logoutRequest } from "../../api/dashboard";

import { logoutSuccess } from "../../features/auth/authSlice";
import { useAppDispatch } from "../../hooks/useAppDispatch";

import type { Flight } from "../../types/flight";
import FlightCard from "../../components/FlightCard";

export default function DashboardPage() {
  const [username, setUsername] = useState("");
  const [flights, setFlights] = useState<Flight[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [showMenu, setShowMenu] = useState(false);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const displayedFlights = flights;

  const fetchUsername = async () => {
    try {
      const response = await getUsername();
      setUsername(response.username);
    } catch (error) {
      console.error("Failed to fetch username", error);
    }
  };

  const fetchFlights = async (currentPage: number) => {
    try {
      const response = await getFlights(currentPage, 3);

      const flightsWithId: Flight[] = response.result.map(
        (flight: Omit<Flight, "id">, index: number) => ({
          ...flight,
          id: `${currentPage}-${index}-${flight.seat}`,
        }),
      );

      setTotal(response.total);

      setFlights((prev) =>
        currentPage === 1 ? flightsWithId : [...prev, ...flightsWithId],
      );
    } catch (error) {
      console.error("Failed to fetch flights", error);
    }
  };

  const handleLoadMore = async () => {
    const nextPage = page + 1;

    await fetchFlights(nextPage);

    setPage(nextPage);
  };

  const handleLogout = async () => {
    try {
      await logoutRequest();
    } catch {
      // ignore logout api error
    }

    localStorage.removeItem("token");

    dispatch(logoutSuccess());

    navigate("/");
  };

useEffect(() => {
  const init = async () => {
    await Promise.all([
      fetchUsername(),
      fetchFlights(1),
    ]);
  };

  init();
}, []);

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>

          <div className="relative">
            <button
              onClick={() => setShowMenu((prev) => !prev)}
              className="
                flex
                items-center
                gap-2
                rounded-xl
                bg-slate-100
                px-4
                py-2
                transition
                hover:bg-slate-200
              ">
              <span>👤</span>
              <span>{username}</span>
            </button>

            {showMenu && (
              <div
                className="
                  absolute
                  right-0
                  top-12
                  z-50
                  w-40
                  overflow-hidden
                  rounded-xl
                  bg-white
                  shadow-xl
                ">
                <button
                  onClick={handleLogout}
                  className="
                    w-full
                    px-4
                    py-3
                    text-left
                    text-red-600
                    hover:bg-red-50
                  ">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Stats */}
        <div className="mb-8 flex items-center justify-between">
          <div className="font-medium text-slate-600">
            Viewed:
            <span className="ml-2 font-bold">{flights.length}</span>
          </div>

          <div className="font-medium text-slate-600">
            Total:
            <span className="ml-2 font-bold">{total}</span>
          </div>
        </div>

        {/* Flights */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
            items-start
          ">
          {displayedFlights.map((flight) => (
            <FlightCard key={flight.id} flight={flight} />
          ))}
        </div>

        {/* Load More */}
        {flights.length < total && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={handleLoadMore}
              className="
                rounded-xl
                bg-blue-600
                px-6
                py-3
                font-medium
                text-white
                transition
                hover:bg-blue-700
              ">
              Load More
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
