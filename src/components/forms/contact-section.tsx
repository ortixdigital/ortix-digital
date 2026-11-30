import { ContactForm } from "./contact-form";

export function ContactSection() {
  return <section className="section" id="contact" aria-labelledby="home-contact-title">
    <div className="shell home-contact-card">
      <div className="contact-intro">
        <h2 id="home-contact-title">Tell Us What You Need Help With</h2>
      </div>
      <ContactForm presentation="compact" />
    </div>
  </section>;
}
