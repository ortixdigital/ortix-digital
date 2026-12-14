import { ContactForm } from "./contact-form";

export function ContactSection() {
  return <section className="section" id="contact" aria-labelledby="home-contact-title">
    <div className="shell home-contact-card">
      <div className="contact-intro">
        <p className="kicker">Start a Conversation</p>
        <h2 id="home-contact-title">Tell us what you’d <em>like to improve.</em></h2>
        <p className="copy">Share what your business offers and where you need help. We’ll use your enquiry to suggest where to start.</p>
      </div>
      <ContactForm location="homepage" submitLabel="Send My Enquiry" />
    </div>
  </section>;
}
