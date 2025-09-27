import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { Menu } from "lucide-react";

export function Header() {
	return (
		<header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
			<div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/95 to-background/90" />

			<div className="container mx-auto flex h-20 items-center justify-between px-4 relative z-10">
				<div className="flex items-center space-x-3">
					<div className="relative">
						<div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/25 flex items-center justify-center">
							<div className="h-6 w-6 rounded bg-background/20" />
						</div>
					</div>
					<span className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
						SkyKin Technologies
					</span>
				</div>

				<nav className="hidden md:flex items-center space-x-8">
					<a
						href="#about"
						className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 group">
						About
						<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
					</a>
					<a
						href="#services"
						className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 group">
						Services
						<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
					</a>
					<a
						href="#industries"
						className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 group">
						Industries
						<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
					</a>
					<a
						href="#contact"
						className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 group">
						Contact
						<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
					</a>
				</nav>

				<div className="flex items-center space-x-4">
					<ThemeToggle />
					<Button
						variant="ghost"
						size="sm"
						className="hidden md:inline-flex hover:bg-primary/10 transition-colors duration-300">
						Log in
					</Button>
					<Button
						size="sm"
						className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-105">
						Get Started
					</Button>
					<Button variant="ghost" size="icon" className="md:hidden">
						<Menu className="h-5 w-5" />
					</Button>
				</div>
			</div>
		</header>
	);
}
