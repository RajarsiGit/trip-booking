import StaticPage from "../../components/StaticPage";

export default function Terms() {
  return (
    <StaticPage title="Terms of use">
      <p>
        Wayfarer is a demonstration project provided as-is, with no warranty of any kind.
        Destination data, pricing, and availability are fictional and for illustration only.
      </p>
      <p>
        No real trips are booked, no real payments are collected, and nothing shown in this app
        constitutes a legally binding reservation or offer.
      </p>
      <p>
        This app is licensed under the GNU General Public License v3.0 — see the{" "}
        <code>LICENSE</code> file in the project source for full terms.
      </p>
    </StaticPage>
  );
}
