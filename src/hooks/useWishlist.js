import { useCallback, useEffect, useState } from "react";
import { readJSON, writeJSON } from "../lib/storage";

const STORAGE_KEY = "wayfarer:wishlist";

export function useWishlist() {
  const [ids, setIds] = useState(() => readJSON(STORAGE_KEY, []));

  useEffect(() => {
    writeJSON(STORAGE_KEY, ids);
  }, [ids]);

  const has = useCallback((id) => ids.includes(id), [ids]);

  const toggle = useCallback((id) => {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  return { ids, has, toggle };
}
