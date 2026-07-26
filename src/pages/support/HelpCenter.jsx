import StaticPage from "../../components/StaticPage";

const FAQS = [
  {
    question: "How do I book a trip?",
    answer:
      "Pick a destination, click \"Book now,\" and work through the 4-step flow: trip details, traveler info, payment, and confirmation.",
  },
  {
    question: "Can I change my dates after booking?",
    answer:
      "This demo doesn't support editing a booking after confirmation — you'd need to make a new booking with the new dates.",
  },
  {
    question: "Is my payment information real or stored anywhere?",
    answer:
      "No. Payment is simulated — nothing is charged and no card details are transmitted or saved.",
  },
  {
    question: "Where is my booking saved?",
    answer:
      "Confirmed bookings are saved to your browser's local storage and listed under \"My trips.\" Clearing your browser data will remove them.",
  },
];

export default function HelpCenter() {
  return (
    <StaticPage title="Help center">
      <p>Answers to the most common questions about using Wayfarer.</p>
      <dl className="mt-2 flex flex-col gap-5">
        {FAQS.map((faq) => (
          <div key={faq.question}>
            <dt className="font-semibold text-slate-900 dark:text-white">{faq.question}</dt>
            <dd className="mt-1">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </StaticPage>
  );
}
