import StaticPage from "../../components/StaticPage";

export default function Cancellations() {
  return (
    <StaticPage title="Cancellations">
      <p>
        Because Wayfarer doesn't process real payments or hold real reservations, there's
        nothing to actually cancel — bookings made here are simulated and exist only in your
        browser's local storage.
      </p>
      <p>
        In a real booking product, this is where you'd find the cancellation window, refund
        policy, and any change fees for each room type.
      </p>
    </StaticPage>
  );
}
