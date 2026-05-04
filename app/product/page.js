import Link from 'next/link';

export const metadata = {
  title: 'Product',
  description: 'Explore Timora — features for rota planning, time & attendance, leave, HR records and reporting.',
};

const features = [
  {
    title: 'Rota planning',
    body: 'Build weekly schedules with drag-and-drop, copy from previous weeks, and detect conflicts before you publish. Staff get notified instantly when their rota goes live.',
    items: ['Drag-and-drop schedule builder', 'Repeating shifts & templates', 'Conflict & availability checks', 'Publish with one click'],
  },
  {
    title: 'Time & attendance',
    body: 'Staff clock in and out from web or mobile. Managers see who&rsquo;s in, approve timesheets and handle exceptions in a few minutes a week.',
    items: ['Web & mobile clock-in', 'Geo & site-based check-in', 'Timesheet approvals', 'Overtime & break tracking'],
  },
  {
    title: 'Leave management',
    body: 'Holiday, sickness and unpaid leave &mdash; all in one flow. Staff request, managers approve, balances update automatically.',
    items: ['Holiday allowance & accrual', 'Sickness tracking', 'Approval workflows', 'Year-end carry-over rules'],
  },
  {
    title: 'HR records',
    body: 'Each staff member has a tidy profile with contracts, ID, certifications and personal details. Documents stay where they belong, not in someone&rsquo;s inbox.',
    items: ['Staff profiles & documents', 'Contract & policy storage', 'Certification expiry alerts', 'GDPR-ready data handling'],
  },
  {
    title: 'Reports & payroll',
    body: 'Hours, leave and pay periods exported in the format your finance team or payroll provider actually wants.',
    items: ['Payroll-ready exports', 'Hours & cost reports', 'Custom CSV exports', 'Period-by-period summaries'],
  },
  {
    title: 'Roles & permissions',
    body: 'Owners, managers and staff get the right view of the data. People only see what they should &mdash; nothing more.',
    items: ['Role-based access control', 'Multi-site support', 'Audit log of changes', 'SSO available on request'],
  },
];

export default function ProductPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-page py-20">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
            Product
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            One tool for rotas, time, leave & HR.
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-3xl">
            Timora replaces spreadsheets, WhatsApp threads and stacks of paper with a single, calm interface for managing your team.
          </p>
        </div>
      </section>

      <section className="container-page py-20 space-y-10">
        {features.map((f) => (
          <div key={f.title} className="grid md:grid-cols-3 gap-8 border-b border-slate-200 pb-10 last:border-0">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">{f.title}</h2>
            </div>
            <div className="md:col-span-2">
              <p className="text-slate-600" dangerouslySetInnerHTML={{ __html: f.body }} />
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {f.items.map((i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-brand-100 text-brand-700 text-[11px] font-bold">&#10003;</span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-slate-50 border-y border-slate-200">
        <div className="container-page py-16 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">See it on your data</h2>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto">
            We&apos;ll set up a sandbox with your team structure and walk through it live. No card. No commitment.
          </p>
          <div className="mt-6">
            <Link href="/contact" className="btn-primary">Book a demo</Link>
          </div>
        </div>
      </section>
    </>
  );
}
