import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 to-white" />
        <div className="container-page py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
              Staff management SaaS
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
              Staff management, sorted.
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-2xl">
              Timora gives growing teams one tidy place to plan rotas, track time, manage leave and keep HR records up to date &mdash; without the spreadsheets.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Book a demo</Link>
              <Link href="/product" className="btn-secondary">See features</Link>
            </div>
            <p className="mt-4 text-xs text-slate-500">No card needed. Live demo with our team in 30 minutes.</p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-slate-200 bg-white">
        <div className="container-page py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ['1 place', 'Rotas, time, leave & HR'],
            ['UK', 'Hosted & supported'],
            ['GDPR', 'Compliant by design'],
            ['Mobile', 'Web & mobile ready'],
          ].map(([k, v]) => (
            <div key={v}>
              <div className="text-xl font-bold text-slate-900">{k}</div>
              <div className="text-sm text-slate-500 mt-1">{v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container-page py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Everything you need, nothing you don&apos;t</h2>
          <p className="mt-3 text-slate-600">
            Built for managers who&apos;d rather be running their team than chasing timesheets.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Rota planning',
              body: 'Drag-and-drop scheduling, repeating shifts and conflict detection. Publish in a click.',
            },
            {
              title: 'Time & attendance',
              body: 'Clock in and out from web or mobile. Approvals, exceptions and overtime &mdash; handled.',
            },
            {
              title: 'Leave management',
              body: 'Holiday, sick leave and time off requests, all with clear balances and approval flows.',
            },
            {
              title: 'HR records',
              body: 'Contracts, documents and personal details kept tidy in each staff member&apos;s profile.',
            },
            {
              title: 'Reports & exports',
              body: 'Payroll-ready reports, CSV exports and the data your finance team actually needs.',
            },
            {
              title: 'Permissions',
              body: 'Owner, manager and staff roles &mdash; people only see what they&apos;re supposed to.',
            },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-slate-200 p-6 bg-white hover:border-brand-300 transition-colors">
              <h3 className="text-lg font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="container-page py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Built for teams between 10 and 500</h2>
            <p className="mt-3 text-slate-600">
              Timora is right-sized for businesses that have outgrown spreadsheets but don&apos;t want a sprawling enterprise HR suite. Cafes, clinics, agencies, retailers, care providers and small operations teams use it every day.
            </p>
            <ul className="mt-6 space-y-2">
              {[
                'Set up in under an hour',
                'Onboarding & training included',
                'UK-based support team',
              ].map((i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-700">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-100 text-brand-700 text-xs font-bold">&#10003;</span>
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm text-slate-500">What customers say</p>
            <p className="mt-3 text-lg text-slate-900">
              &ldquo;We replaced three spreadsheets and a WhatsApp group with Timora. Our managers got their evenings back.&rdquo;
            </p>
            <p className="mt-4 text-sm text-slate-500">&mdash; Operations Manager, hospitality group</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">See Timora in action</h2>
        <p className="mt-3 text-slate-600 max-w-xl mx-auto">
          Book a 30-minute demo with our team. We&apos;ll show you around with your kind of team in mind.
        </p>
        <div className="mt-6">
          <Link href="/contact" className="btn-primary">Book a demo</Link>
        </div>
      </section>
    </>
  );
}
