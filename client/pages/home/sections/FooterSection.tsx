import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

import logo from "@/assets/logo/velakoda.svg";

export function FooterSection() {
  return (
    <section id="footer" className="h-full w-full snap-start bg-white">
      <div className="container mx-auto flex h-full flex-col px-4 py-10">
        <div className="grid gap-10 md:grid-cols-[1.6fr_0.7fr_0.6fr] md:items-start">
          <div>
            <div className="flex items-center gap-2">
              <img src={logo} alt="VelaKoda" className="h-7 w-auto" />
            </div>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-600">
              VelaKoda is an intelligent AI platform built on your data. Secure,
              private, and multilingual—empowering teams with accurate insights,
              smarter conversations, and scalable automation.
            </p>

            <div className="mt-5 flex items-center gap-2">
              {[
                { label: "Facebook", Icon: Facebook },
                { label: "LinkedIn", Icon: Linkedin },
                { label: "Twitter", Icon: Twitter },
                { label: "Instagram", Icon: Instagram },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white transition-colors hover:bg-[rgb(199,157,7)]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-900">Our Company</p>
            <ul className="mt-4 space-y-2 text-xs text-slate-600">
              <li>
                <Link to="/#smarter" className="hover:text-slate-900">
                  Why Choose VelaKoda
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className="hover:text-slate-900">
                  How it Works
                </Link>
              </li>
              <li>
                <Link to="/#pricing" className="hover:text-slate-900">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="hover:text-slate-900">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-900">Legal</p>
            <ul className="mt-4 space-y-2 text-xs text-slate-600">
              <li>
                <Link to="/privacy" className="hover:text-slate-900">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-slate-900">
                  Terms &amp; Condition
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 bg-[rgb(199,157,7)] py-4">
          <p className="text-center text-[11px] text-white/95">
            © VelaKoda 2026. All Rights Reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
