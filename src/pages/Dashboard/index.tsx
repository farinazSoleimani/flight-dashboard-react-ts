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
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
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

  const fetchFlights = async (currentPage: number): Promise<boolean> => {
    if (currentPage === 1) {
      setIsLoading(true);
    } else {
      setIsLoadingMore(true);
    }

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

      return true;
    } catch (error) {
      console.error("Failed to fetch flights", error);
      return false;
    } finally {
      if (currentPage === 1) {
        setIsLoading(false);
      } else {
        setIsLoadingMore(false);
      }
    }
  };

  const handleLoadMore = async () => {
    if (isLoadingMore) return;

    const nextPage = page + 1;
    const success = await fetchFlights(nextPage);

    if (success) {
      setPage(nextPage);
    }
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
      await Promise.all([fetchUsername(), fetchFlights(1)]);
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

        {/* Flights */}
        {isLoading ? (
          <div
            className="flex min-h-64 flex-col items-center justify-center gap-4"
            role="status"
            aria-live="polite">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

            <p className="text-sm font-medium text-slate-500">
              Loading flights...
            </p>
          </div>
        ) : flights.length === 0 ? (
          <div className="flex min-h-64 items-center justify-center">
            <p className="text-slate-500">
              Unable to load flights. Please try again.
            </p>
          </div>
        ) : (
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
        )}

        {/* Load More */}
        {flights.length < total && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={handleLoadMore}
              disabled={isLoadingMore}
              className="
                rounded-xl
                bg-blue-600
                px-6
                py-3
                font-medium
                text-white
                transition
                hover:bg-blue-700
disabled:cursor-not-allowed disabled:opacity-60
              ">
              {isLoadingMore ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
