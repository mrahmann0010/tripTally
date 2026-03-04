import { useLocalStorage } from "./useLocalStorage";
import { generateTripId } from "../utils/formatters";

const DEFAULT_TRIP = {
  id: "trip_default",
  name: "My First Trip",
  budget: 0,
  currency: "USD",
  startDate: "",
  endDate: "",
  createdAt: new Date().toISOString(),
};

export function useTrips() {
  const [trips, setTrips] = useLocalStorage("tt_trips", [DEFAULT_TRIP]);
  const [activeTripId, setActiveTripId] = useLocalStorage(
    "tt_active_trip",
    "trip_default",
  );

  const activeTrip = trips.find((t) => t.id === activeTripId) || trips[0];

  function createTrip(
    name,
    { budget = 0, currency = "USD", startDate = "", endDate = "" } = {},
  ) {
    const newTrip = {
      id: generateTripId(),
      name,
      budget: parseFloat(budget) || 0,
      currency,
      startDate,
      endDate,
      createdAt: new Date().toISOString(),
    };
    setTrips((prev) => [...prev, newTrip]);
    setActiveTripId(newTrip.id);
    return newTrip;
  }

  function updateTrip(id, changes) {
    setTrips((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...changes } : t)),
    );
  }

  function deleteTrip(id) {
    if (trips.length <= 1) return;
    setTrips((prev) => {
      const remaining = prev.filter((t) => t.id !== id);
      if (activeTripId === id) setActiveTripId(remaining[0].id);
      return remaining;
    });
    try {
      localStorage.removeItem(`tt_expenses_${id}`);
    } catch {}
  }

  return {
    trips,
    activeTrip,
    activeTripId,
    setActiveTripId,
    createTrip,
    updateTrip,
    deleteTrip,
  };
}
