import { useCallback, useEffect, useState } from "react";
import { readJSON, writeJSON } from "../lib/storage";

const STORAGE_KEY = "wayfarer:trips";

export function useTrips() {
  const [trips, setTrips] = useState(() => readJSON(STORAGE_KEY, []));

  useEffect(() => {
    writeJSON(STORAGE_KEY, trips);
  }, [trips]);

  const addTrip = useCallback((trip) => {
    setTrips((prev) => [trip, ...prev]);
  }, []);

  return { trips, addTrip };
}
