import { HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

const footerLinks = {
  company: {
    title: "Dakingo",
    links: ["Our Story", "Contact Us", "Locate Stores", "Media", "Careers"],
  },
  knowUs: {
    title: "KNOW US",
    links: ["Contact Us", "Blog"],
  },
  needHelp: {
    title: "NEED HELP",
    links: ["Cancellation And Refund", "Privacy Policy"],
  },
  moreInfo: {
    title: "MORE INFO",
    links: ["Terms And Policy", "Customer Grievance"],
  },
  moreInfo2: {
    title: "MORE INFO",
    links: ["Coupons & Offers", "Download App"],
  },
}

export function Footer() {
  return (
    <footer className="bg-card">
      {/* Trust banner */}
      <div className="bg-primary text-primary-foreground py-4 px-4 text-center rounded-t-3xl">
        <p className="text-lg font-semibold">
          Dakingo – Your Trusted FSSAI Certified Online Bakery for Every
          Celebration
        </p>
      </div>

      {/* Footer content */}
      <div className="container mx-auto py-10 px-4">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Company links */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-2xl font-bold text-primary mb-4">
              {footerLinks.company.title}
            </h3>
            <ul className="space-y-2">
              {footerLinks.company.links.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Know Us */}
          <div>
            <h4 className="text-sm font-bold text-primary mb-4">
              {footerLinks.knowUs.title}
            </h4>
            <ul className="space-y-2">
              {footerLinks.knowUs.links.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Need Help */}
          <div>
            <h4 className="text-sm font-bold text-primary mb-4">
              {footerLinks.needHelp.title}
            </h4>
            <ul className="space-y-2">
              {footerLinks.needHelp.links.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Info */}
          <div>
            <h4 className="text-sm font-bold text-primary mb-4">
              {footerLinks.moreInfo.title}
            </h4>
            <ul className="space-y-2">
              {footerLinks.moreInfo.links.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Info 2 */}
          <div>
            <h4 className="text-sm font-bold text-primary mb-4">
              {footerLinks.moreInfo2.title}
            </h4>
            <ul className="space-y-2">
              {footerLinks.moreInfo2.links.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter and Help */}
        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Input
              placeholder="Enter Email Address"
              className="max-w-xs bg-secondary border-0 rounded-full"
            />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
              SUBSCRIBE
            </Button>
          </div>

          <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <HelpCircle className="h-5 w-5" />
            <span className="text-sm">Hey, need any help?</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
