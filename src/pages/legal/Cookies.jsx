import { Link } from "react-router-dom";
import StaticPage from "../../components/StaticPage";

export default function Cookies() {
  return (
    <StaticPage title="Cookies">
      <p>Wayfarer doesn't set or read any cookies, and there is no tracking or analytics.</p>
      <p>
        The app uses your browser's localStorage instead, to remember your wishlist, past
        bookings, and theme preference on this device only. See the{" "}
        <Link to="/privacy" className="text-sky-600 hover:underline dark:text-sky-400">
          Privacy
        </Link>{" "}
        page for details.
      </p>
    </StaticPage>
  );
}
