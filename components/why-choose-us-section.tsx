export function WhyChooseUsSection() {
  const features = [
    {
      title: "Reliability",
      description: "99.9% uptime guarantee with robust infrastructure and proactive monitoring.",
      icon: "⚡",
    },
    {
      title: "Local Expertise",
      description: "Deep understanding of Ethiopian market dynamics and regulatory requirements.",
      icon: "🌍",
    },
    {
      title: "Enterprise Focus",
      description: "Specialized solutions designed for large-scale enterprise operations and workflows.",
      icon: "🎯",
    },
    {
      title: "Global Standards",
      description: "International best practices and compliance with global technology standards.",
      icon: "🏆",
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">Why Choose SkyKin Technologies</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Our commitment to excellence and innovation sets us apart in the Ethiopian technology landscape
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-balance">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
