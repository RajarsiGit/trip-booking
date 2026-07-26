import * as makemytrip from "./makemytrip.js";
import * as goibibo from "./goibibo.js";
import * as agoda from "./agoda.js";
import * as booking from "./booking.js";

// Add a new source by dropping a file in this folder that exports
// { id, label, homepage, search(query) } and listing it here.
export const providers = [makemytrip, goibibo, agoda, booking];

export function getProvider(id) {
  return providers.find((p) => p.id === id);
}
