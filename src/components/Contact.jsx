import { useState } from "react";
import "./Contact.css";

const EMAIL = "ton-email@exemple.com";
const SUBJECT = "Contact depuis ton portfolio";
const BODY = "Bonjour Aliou,\n\n";

const to = encodeURIComponent(EMAIL);
const s = encodeURIComponent(SUBJECT);
const b = encodeURIComponent(BODY);

const mailOptions = [
  {
    name: "Application mail par défaut",
    href: `mailto:${EMAIL}?subject=${s}&body=${b}`,
  },
  {
    name: "Gmail",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${s}&body=${b}`,
  },
  {
    name: "Outlook / Hotmail",
    href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${s}&body=${b}`,
  },
  {
    name: "Yahoo Mail",
    href: `https://compose.mail.yahoo.com/?to=${to}&subject=${s}&body=${b}`,
  },
  {
    name: "Proton Mail",
    href: `https://mail.proton.me/compose?to=${to}&subject=${s}&body=${b}`,
  },
];

function Contact() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert(EMAIL);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container contact-inner">
        <h2 className="section-title">03 // contact</h2>
        <p className="contact-heading">On travaille ensemble ?</p>
        <p className="contact-text">
          Je cherche un stage en développement web. Écris-moi, je réponds vite.
        </p>

        <div className="contact-buttons">
          <div className="mail-wrapper">
            <button
              className="btn btn-primary"
              onClick={() => setOpen(!open)}
            >
              Me contacter ▾
            </button>

            {open && (
              <div className="mail-menu">
                {mailOptions.map((option) => (
                  <a
                    key={option.name}
                    href={option.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    {option.name}
                  </a>
                ))}
                <button onClick={copyEmail}>
                  {copied ? "Adresse copiée ✓" : "Copier l'adresse"}
                </button>
              </div>
            )}
          </div>

          <a
            href="https://github.com/Alioudiarra"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/aliou-diarra-dev/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;