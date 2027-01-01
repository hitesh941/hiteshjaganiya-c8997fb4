const rows = [
  { label: "Best for", consultant: "You need a clear plan and one person responsible for it", agency: "You need many things done every month by a team", freelancer: "You know exactly which task you need done" },
  { label: "Who you talk to", consultant: "The person doing the thinking", agency: "Usually an account manager", freelancer: "The person doing the task" },
  { label: "Strategy", consultant: "The main part of the work", agency: "Often included, depth varies by plan", freelancer: "Usually not included" },
  { label: "Capacity", consultant: "Limited, so the work has to be prioritised", agency: "Higher, with designers, writers and ad managers", freelancer: "Limited to one or two skills" },
  { label: "Main risk", consultant: "One person, so check availability first", agency: "Your account may be handled by a junior", freelancer: "Nobody connects the separate pieces" },
];

const columns = [
  { key: "consultant", label: "Consultant" },
  { key: "agency", label: "Agency" },
  { key: "freelancer", label: "Freelancer" },
] as const;

const ConsultantCompareSection = () => (
  <section className="section-padding bg-background" aria-labelledby="consultant-compare-heading">
    <div className="container-custom">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-4xl mb-10">
          <h2 id="consultant-compare-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
            Consultant, Agency or Freelancer: Which One Do You Need?
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            A consultant is not the right choice for every business. This is how the three usually differ.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="block w-full border-collapse text-left md:table">
            <thead className="hidden md:table-header-group">
              <tr className="bg-secondary/60">
                <td className="w-[16%] p-5" />
                {columns.map((column) => (
                  <th key={column.key} scope="col" className="w-[28%] p-5 text-lg font-semibold text-foreground">{column.label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {rows.map((row) => (
                <tr key={row.label} className="block border-t border-border align-top first:border-t-0 md:table-row md:first:border-t">
                  <th scope="row" className="block bg-secondary/60 px-5 py-3 font-semibold text-foreground md:table-cell md:bg-transparent md:p-5">{row.label}</th>
                  {columns.map((column) => (
                    <td key={column.key} data-label={column.label} className="block px-5 py-3 leading-relaxed text-muted-foreground before:block before:text-sm before:font-semibold before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-5 md:before:hidden">{row[column.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-foreground">
          If you need daily posts, videos and design at volume, an agency will suit you better. If money is going out and
          you cannot tell what it is bringing back, start with a consultant.
        </p>
      </div>
    </div>
  </section>
);

export default ConsultantCompareSection;
