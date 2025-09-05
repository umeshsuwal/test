import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 px-4 mt-14">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
            <Image src="/logo.png" alt="SajhaMela Logo" width={80} height={80} />
              <span className="text-2xl font-bold text-foreground"
                style={{ fontFamily: 'Rosmatika, sans-serif' }}>
                SajhaMela
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Connecting IT students with amazing opportunities. Never miss another hackathon, workshop, or seminar.
            </p>
          </div>

          {/* For Students */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">For Students</h4>
            <ul className="space-y-2 text-sm">
              {[
                { name: "Browse Events", href: "/events" },
                { name: "My Dashboard", href: "/dashboard" },
                { name: "Sign Up", href: "/auth/signup" },
                { name: "Help Center", href: "#" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Organizers */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">For Organizers</h4>
            <ul className="space-y-2 text-sm">
              {[
                { name: "Create Event", href: "/events/create" },
                { name: "Organizer Dashboard", href: "/organizer/dashboard" },
                { name: "Pricing", href: "#" },
                { name: "Resources", href: "#" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              {[
                { name: "Privacy Policy", href: "#" },
                { name: "Terms of Service", href: "#" },
                { name: "Contact Us", href: "#" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-border mt-8 pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Sajhamela. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}