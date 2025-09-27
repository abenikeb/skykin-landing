export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-primary"></div>
              <span className="text-lg font-bold">SkyKin Technologies</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Empowering enterprises with innovative IT solutions across Ethiopia and beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Enterprise IT
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Software Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Cloud Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Cybersecurity
                </a>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-semibold mb-4">Industries</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Banking
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Healthcare
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Government
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Education
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Addis Ababa, Ethiopia</li>
              <li>+251 11 XXX XXXX</li>
              <li>info@skykintech.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">© 2025 SkyKin Technologies Plc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
