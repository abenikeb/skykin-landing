export function IndustriesSection() {
  const industries = [
    "Banking & Financial Services",
    "Insurance",
    "Telecommunications",
    "Healthcare",
    "Government & Public Sector",
    "Manufacturing",
    "Education",
    "Retail & E-commerce",
  ]

  return (
    <section id="industries" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">Industries We Serve</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Delivering specialized technology solutions across diverse industry sectors
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-md transition-shadow"
            >
              <span className="text-sm font-medium text-card-foreground">{industry}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
