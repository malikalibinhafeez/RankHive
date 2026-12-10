const hubRows = [
  {
    hub: 'Arfa Software Technology Park',
    teams: 'Incubators and registered firms',
    focus: 'Public tech programs, startups, training',
    fit: 'Early founders and learners',
  },
  {
    hub: 'Gulberg',
    teams: 'Digital agencies and mid-size teams',
    focus: 'Web platforms, UI/UX, local search',
    fit: 'Commercial brands and SMEs',
  },
  {
    hub: 'Johar Town',
    teams: 'Campus-adjacent software teams',
    focus: 'MERN, Python, QA, internships',
    fit: 'Graduates and agile builds',
  },
  {
    hub: 'DHA Lahore',
    teams: 'Product and export studios',
    focus: 'SaaS tools and enterprise support',
    fit: 'Long-term product teams',
  },
];

export default function OurProcess() {
  return (
    <section id="process" className="section-padding bg-[#0D0D0D]">
      <div className="container-max max-w-5xl space-y-6">
        <div>
          <h2 className="heading-md text-white mb-4">
            Comparing Major <span className="gold-text">Tech Hubs</span> in Lahore
          </h2>
          <p className="text-muted leading-relaxed">
            Lahore tech firms cluster in specific commercial corridors depending on team size, university proximity, and client focus. Reviewing{' '}
            <a
              href="https://en.wikipedia.org/wiki/Arfa_Software_Technology_Park"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              Arfa Software Technology Park
            </a>
            , Gulberg, Johar Town, and DHA helps businesses and students match each zone to their practical goals.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-gold/10">
                <th className="px-4 py-3 font-semibold text-white">Lahore Hub</th>
                <th className="px-4 py-3 font-semibold text-white">Team Profile</th>
                <th className="px-4 py-3 font-semibold text-white">Common Work</th>
                <th className="px-4 py-3 font-semibold text-white">Best Fit</th>
              </tr>
            </thead>
            <tbody>
              {hubRows.map((row) => (
                <tr key={row.hub} className="border-b border-white/5 last:border-0">
                  <td className="px-4 py-3 font-medium text-white">{row.hub}</td>
                  <td className="px-4 py-3 text-muted">{row.teams}</td>
                  <td className="px-4 py-3 text-muted">{row.focus}</td>
                  <td className="px-4 py-3 text-muted">{row.fit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
