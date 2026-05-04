export const metadata = {
  title: 'About',
  description: 'Timora is a staff management SaaS by Vegastra, a UK-based bespoke software studio.',
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-page py-20">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
            About Timora
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Built by a software studio, run like a product.
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-3xl">
            Timora is a staff management SaaS made by{' '}
            <a href="https://vegastra.co.uk" className="text-brand-700 hover:underline">Vegastra</a>, a UK-based bespoke software studio. It started life as a custom build for a single client and grew into a product used by teams across the UK.
          </p>
        </div>
      </section>

      <section className="container-page py-20 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Where we come from</h2>
          <p className="mt-3 text-slate-600">
            Vegastra builds bespoke software. Over the years, we kept seeing the same pattern across different clients &mdash; managers buried in rotas, sickness logs and timesheets, with the same gaps in every off-the-shelf tool.
          </p>
          <p className="mt-3 text-slate-600">
            Timora is what happens when a software studio gets fed up of solving the same problem one client at a time. So we packaged it up, polished it, and turned it into a product.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">What we believe</h2>
          <ul className="mt-3 space-y-4">
            {[
              ['Calm software', 'Tools should fade into the background, not demand attention.'],
              ['Right-sized', 'Built for real team sizes &mdash; not enterprise, not solo.'],
              ['Honest pricing', 'Clear plans. No surprise add-ons. No call to sales for basic features.'],
              ['UK-based', 'Hosted, supported and built in the United Kingdom.'],
            ].map(([t, b]) => (
              <li key={t}>
                <div className="font-semibold text-slate-900">{t}</div>
                <div className="text-sm text-slate-600 mt-1">{b}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 border-y border-slate-200">
        <div className="container-page py-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">A product of Vegastra</h2>
          <p className="mt-3 text-slate-600 max-w-3xl">
            Vegastra Ltd is a UK-based software studio specialising in bespoke software for ambitious businesses. Timora is one of our products. If you need something more custom than Timora, the same team can build it for you.
          </p>
          <div className="mt-6">
            <a href="https://vegastra.co.uk" className="btn-secondary">Visit vegastra.co.uk</a>
          </div>
        </div>
      </section>
    </>
  );
}
