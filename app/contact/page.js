export const metadata = {
  title: 'Contact',
  description: 'Book a demo of Timora or get in touch with our UK-based team.',
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-page py-20">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
            Get in touch
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Book a demo or ask us anything.
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-3xl">
            Tell us a little about your team and we&apos;ll set up a 30-minute walkthrough. We usually reply within a working day.
          </p>
        </div>
      </section>

      <section className="container-page py-20 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Talk to the team</h2>
          <p className="mt-3 text-slate-600">
            We&apos;re a small UK-based team. You&apos;ll talk to a real person, not a sales script.
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-slate-900">Email</dt>
              <dd className="mt-1 text-slate-600">
                <a href="mailto:team@vegastra.co.uk" className="text-brand-700 hover:underline">team@vegastra.co.uk</a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Hours</dt>
              <dd className="mt-1 text-slate-600">Mon &ndash; Fri, 9:00 &ndash; 18:00 GMT</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Made by</dt>
              <dd className="mt-1 text-slate-600">
                <a href="https://vegastra.co.uk" className="text-brand-700 hover:underline">Vegastra Ltd</a>, United Kingdom
              </dd>
            </div>
          </dl>
        </div>

        <form
          className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 space-y-4"
          action="mailto:team@vegastra.co.uk"
          method="post"
          encType="text/plain"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700">Name</label>
              <input
                name="name"
                type="text"
                required
                className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Work email</label>
              <input
                name="email"
                type="email"
                required
                className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                placeholder="jane@company.com"
              />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700">Company</label>
              <input
                name="company"
                type="text"
                className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                placeholder="Acme Ltd"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Team size</label>
              <select
                name="teamSize"
                className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                defaultValue=""
              >
                <option value="" disabled>Choose one</option>
                <option>Under 10</option>
                <option>10 &ndash; 50</option>
                <option>51 &ndash; 200</option>
                <option>201 &ndash; 500</option>
                <option>500+</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">What would you like help with?</label>
            <textarea
              name="message"
              rows={5}
              required
              className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              placeholder="A bit about your team and what you&apos;re trying to fix..."
            />
          </div>
          <button type="submit" className="btn-primary w-full md:w-auto">Request demo</button>
          <p className="text-xs text-slate-500">
            We only use your details to reply about Timora. No newsletter sign-ups, no third parties.
          </p>
        </form>
      </section>
    </>
  );
}
