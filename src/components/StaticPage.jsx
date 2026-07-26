export default function StaticPage({ title, children }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">{title}</h1>
      <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
        {children}
      </div>
    </section>
  );
}
