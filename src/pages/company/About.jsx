import StaticPage from "../../components/StaticPage";

export default function About() {
  return (
    <StaticPage title="About Wayfarer">
      <p>
        Wayfarer is a small booking experience built around one idea: finding and reserving a
        trip shouldn't take an afternoon. We curate a focused list of destinations, show the
        full price up front, and keep the booking flow to four short steps.
      </p>
      <p>
        This project is a front-end demo — there's no call center, no real inventory, and no
        payments are actually processed. Everything you see (destinations, pricing, bookings)
        runs entirely in your browser.
      </p>
    </StaticPage>
  );
}
