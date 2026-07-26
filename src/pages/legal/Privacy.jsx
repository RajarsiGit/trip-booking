import StaticPage from "../../components/StaticPage";

export default function Privacy() {
  return (
    <StaticPage title="Privacy">
      <p>
        Wayfarer has no backend and no server. Nothing you type into this app — search terms,
        traveler details, or the payment form — is ever sent anywhere.
      </p>
      <p>The only data that persists is stored locally in your browser, via localStorage:</p>
      <ul className="list-disc pl-5">
        <li>Destinations you've saved to your wishlist</li>
        <li>Bookings you've completed, shown on the "My trips" page</li>
        <li>Your light/dark theme preference</li>
      </ul>
      <p>
        None of this data leaves your device, is shared with any third party, or is used for
        tracking or advertising. Clearing your browser's site data for this app removes it
        permanently.
      </p>
    </StaticPage>
  );
}
