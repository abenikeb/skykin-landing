import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ServicesSection } from "@/components/services-section";
import { WhyChooseUsSection } from "@/components/why-choose-us-section";
import { IndustriesSection } from "@/components/industries-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

export default function HomePage() {
	return (
		<ThemeProvider defaultTheme="dark">
			<div className="min-h-screen bg-background">
				<Header />
				<main>
					<HeroSection />
					<AboutSection />
					<ServicesSection />
					<WhyChooseUsSection />
					<IndustriesSection />
					<ContactSection />
				</main>
				<Footer />
			</div>
		</ThemeProvider>
	);
}
