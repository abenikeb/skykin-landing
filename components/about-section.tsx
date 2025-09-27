export function AboutSection() {
	return (
		<section id="about" className="py-32 relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-background to-muted/10" />
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary))_0%,transparent_50%)] opacity-5" />

			<div className="absolute top-1/4 left-10 w-2 h-2 bg-primary/30 rounded-full animate-pulse" />
			<div className="absolute top-1/3 right-20 w-1 h-1 bg-primary/40 rounded-full animate-pulse delay-500" />
			<div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-primary/20 rounded-full animate-pulse delay-1000" />

			<div className="container mx-auto px-4 relative z-10">
				<div className="max-w-5xl mx-auto text-center">
					<h2 className="text-5xl md:text-6xl font-bold text-balance mb-8 bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
						About SkyKin Technologies Plc
					</h2>
					<p className="text-xl text-muted-foreground text-balance mb-16 leading-relaxed max-w-4xl mx-auto">
						Founded with a vision to drive digital transformation across
						Ethiopia, SkyKin Technologies Plc has emerged as a leading provider
						of enterprise IT solutions. We combine deep local expertise with
						global standards to deliver innovative technology solutions that
						empower businesses to thrive in the digital age.
					</p>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
						<div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background/50 backdrop-blur-sm p-8 hover:bg-background/80 transition-all duration-500 hover:scale-105">
							<div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
							<div className="relative z-10 text-center">
								<div className="text-5xl font-bold text-primary mb-3 group-hover:scale-110 transition-transform duration-300">
									10+
								</div>
								<div className="text-sm text-muted-foreground font-medium">
									Years of Experience
								</div>
							</div>
						</div>

						<div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background/50 backdrop-blur-sm p-8 hover:bg-background/80 transition-all duration-500 hover:scale-105 delay-100">
							<div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
							<div className="relative z-10 text-center">
								<div className="text-5xl font-bold text-primary mb-3 group-hover:scale-110 transition-transform duration-300">
									500+
								</div>
								<div className="text-sm text-muted-foreground font-medium">
									Enterprise Clients
								</div>
							</div>
						</div>

						<div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background/50 backdrop-blur-sm p-8 hover:bg-background/80 transition-all duration-500 hover:scale-105 delay-200">
							<div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
							<div className="relative z-10 text-center">
								<div className="text-5xl font-bold text-primary mb-3 group-hover:scale-110 transition-transform duration-300">
									99.9%
								</div>
								<div className="text-sm text-muted-foreground font-medium">
									Uptime Guarantee
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
