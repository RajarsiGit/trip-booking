export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-white">
                ✈
              </span>
              Wayfarer
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Book your next adventure in minutes.
            </p>
          </div>

          {[
            { title: "Company", items: ["About", "Careers", "Press"] },
            { title: "Support", items: ["Help center", "Contact", "Cancellations"] },
            { title: "Legal", items: ["Privacy", "Terms", "Cookies"] },
          ].map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-slate-900">{col.title}</h3>
              <ul className="mt-3 space-y-2">
                {col.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-slate-500 hover:text-sky-600">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Wayfarer, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
