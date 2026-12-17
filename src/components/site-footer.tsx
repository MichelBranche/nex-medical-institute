import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { SecondaryButton } from "@/components/secondary-button";
import { Wordmark } from "@/components/wordmark";
import { contacts, footerCopy, footerNav, legalNav, site, social, ui } from "@/content/site";

const socialIcons = [Instagram, Linkedin, Youtube] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Wordmark size="footer" />
          <span className="footer-divider" aria-hidden="true" />
          <p className="footer-tagline">{footerCopy.tagline}</p>
        </div>

        <div className="footer-row">
          <nav aria-label={footerCopy.navLabel}>
            <ul>
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <SecondaryButton href="/prenota" tone="inverse">
            {ui.book}
          </SecondaryButton>
        </div>

        <div className="footer-contacts">
          <ul>
            <li>
              <MapPin aria-hidden="true" size={16} />
              <span>
                {contacts.address}
                <small>{footerCopy.addressNote}</small>
              </span>
            </li>
            <li>
              <Phone aria-hidden="true" size={16} />
              <a href={contacts.phoneHref}>{contacts.phoneDisplay}</a>
            </li>
            <li>
              <Mail aria-hidden="true" size={16} />
              <a href={contacts.emailHref}>{contacts.email}</a>
            </li>
          </ul>
          <ul className="footer-social">
            {social.map((item, index) => {
              const Icon = socialIcons[index];
              return (
                <li key={item.label}>
                  <Link href={item.href} aria-label={item.label}>
                    {Icon ? <Icon aria-hidden="true" size={18} /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="footer-demo">
          {site.demoShort} {footerCopy.extra}
        </p>

        <div className="footer-base">
          <p>
            © {site.year} {site.name}. {footerCopy.rights}
          </p>
          <nav aria-label={footerCopy.infoLabel}>
            <ul>
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
