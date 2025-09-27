import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

export function ServicesSection() {
	const services = [
		{
			title: "Enterprise IT Solutions",
			description:
				"Comprehensive IT infrastructure and systems integration for large-scale operations.",
			image: "/enterprise-server-infrastructure-technology.jpg",
		},
		{
			title: "Software Development",
			description:
				"Custom software applications tailored to your business requirements and workflows.",
			image: "/software-development-coding-programming.jpg",
		},
		{
			title: "Cloud & Infrastructure Services",
			description:
				"Scalable cloud solutions and robust infrastructure management for modern enterprises.",
			image: "/cloud-computing-infrastructure-servers.jpg",
		},
		{
			title: "IT Consulting & Support",
			description:
				"Strategic technology consulting and 24/7 technical support for optimal performance.",
			image: "/it-consulting-support-technical-assistance.jpg",
		},
		{
			title: "Cybersecurity Solutions",
			description:
				"Advanced security measures to protect your digital assets and sensitive data.",
			image: "/cybersecurity-shield-protection-lock.jpg",
		},
		{
			title: "Digital Transformation",
			description:
				"End-to-end digital transformation strategies to modernize your business operations.",
			image: "/digital-transformation-innovation-growth.jpg",
		},
	];

	return (
		<section id="services" className="py-32 relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/20" />
			<div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

			<div className="absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse" />
			<div className="absolute bottom-20 right-1/4 w-80 h-80 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

			<div className="container mx-auto px-4 relative z-10">
				<div className="text-center mb-20">
					<h2 className="text-5xl md:text-6xl font-bold text-balance mb-8 bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
						Our Services
					</h2>
					<p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
						Comprehensive technology solutions designed to meet the complex
						needs of modern enterprises
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{services.map((service, index) => (
						<Card
							key={index}
							className="group relative overflow-hidden border-border/50 bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/10">
							<div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

							<CardHeader className="relative z-10 pb-4">
								<div className="relative mb-6 flex items-center justify-center">
									<div className="relative p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-500">
										<Image
											src={service.image || "/placeholder.svg"}
											alt={service.title}
											width={80}
											height={80}
											className="relative z-10 transition-transform duration-500 group-hover:scale-110 rounded-lg object-cover"
										/>
										<div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
									</div>
								</div>
								<CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
									{service.title}
								</CardTitle>
							</CardHeader>
							<CardContent className="relative z-10">
								<CardDescription className="text-base leading-relaxed text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
									{service.description}
								</CardDescription>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
