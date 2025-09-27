import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, Zap, Shield } from "lucide-react";

export function HeroSection() {
	return (
		<section className="relative min-h-screen flex items-center justify-center overflow-hidden">
			<div className="absolute inset-0">
				{/* Grid pattern */}
				<div className="absolute inset-0 opacity-20">
					<svg
						className="w-full h-full"
						viewBox="0 0 100 100"
						preserveAspectRatio="none">
						<defs>
							<pattern
								id="grid"
								width="10"
								height="10"
								patternUnits="userSpaceOnUse">
								<path
									d="M 10 0 L 0 0 0 10"
									fill="none"
									stroke="currentColor"
									strokeWidth="0.5"
									opacity="0.3"
								/>
							</pattern>
						</defs>
						<rect width="100%" height="100%" fill="url(#grid)" />
					</svg>
				</div>

				<div className="absolute top-20 right-20 w-96 h-96 opacity-30">
					<div className="w-full h-full rounded-full bg-gradient-to-br from-primary/40 via-chart-2/30 to-chart-4/40 blur-3xl animate-float"></div>
				</div>
				<div className="absolute bottom-20 left-20 w-80 h-80 opacity-25">
					<div
						className="w-full h-full rounded-full bg-gradient-to-tr from-chart-3/40 via-primary/30 to-chart-5/40 blur-3xl animate-float"
						style={{ animationDelay: "2s" }}></div>
				</div>
				<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] opacity-20">
					<div className="w-full h-full bg-gradient-to-r from-primary/20 via-chart-2/20 to-chart-4/20 blur-3xl animate-gradient"></div>
				</div>
			</div>

			<div className="container mx-auto px-6 relative z-10 mt-5">
				<div className="max-w-6xl mx-auto text-center">
					<div className="inline-flex items-center glass-effect rounded-full px-6 py-3 text-sm mb-12 animate-pulse-glow">
						<span className="text-foreground/90 font-medium">
							Leading IT Solutions Provider in Ethiopia
						</span>
					</div>

					<div className="mb-8">
						<h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-balance mb-6 leading-none">
							<span className="text-foreground">SkyKin</span>{" "}
							<span className="bg-gradient-to-r from-primary via-chart-2 to-chart-4 bg-clip-text text-transparent animate-gradient">
								Technologies
							</span>
						</h1>
						<p className="text-2xl md:text-4xl lg:text-5xl font-bold text-muted-foreground/80 text-balance leading-tight">
							The complete platform to{" "}
							<span className="text-foreground">build the future</span>
						</p>
					</div>

					<p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-4xl mx-auto mb-12 leading-relaxed font-light">
						Your team's toolkit to stop configuring and start innovating.
						Securely build, deploy, and scale the best digital experiences with
						cutting-edge technology solutions.
					</p>

					<div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
						<Button
							size="lg"
							className="text-lg px-10 py-7 h-auto group bg-primary hover:bg-primary/90 rounded-full font-semibold shadow-2xl hover:shadow-primary/25 transition-all duration-300">
							Get Started
							<ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
						</Button>
						<Button
							variant="outline"
							size="lg"
							className="text-lg px-10 py-7 h-auto glass-effect group rounded-full font-semibold hover:bg-accent/20 transition-all duration-300 bg-transparent">
							<Play className="mr-3 h-5 w-5" />
							Explore the Platform
						</Button>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
						{[
							{
								icon: Zap,
								number: "500+",
								label: "Projects Delivered",
								delay: "0s",
							},
							{
								icon: Shield,
								number: "50+",
								label: "Enterprise Clients",
								delay: "0.2s",
							},
							{
								icon: Sparkles,
								number: "99.9%",
								label: "Uptime Guarantee",
								delay: "0.4s",
							},
							{
								icon: ArrowRight,
								number: "24/7",
								label: "Expert Support",
								delay: "0.6s",
							},
						].map((stat, index) => (
							<div
								key={index}
								className="glass-effect rounded-2xl p-6 text-center group hover:bg-accent/10 transition-all duration-500 animate-float"
								style={{ animationDelay: stat.delay }}>
								<stat.icon className="h-8 w-8 mx-auto mb-4 text-primary group-hover:scale-110 transition-transform duration-300" />
								<div className="text-3xl font-black text-primary mb-2 group-hover:text-chart-2 transition-colors duration-300">
									{stat.number}
								</div>
								<div className="text-sm text-muted-foreground font-medium">
									{stat.label}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>

			<div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
		</section>
	);
}
