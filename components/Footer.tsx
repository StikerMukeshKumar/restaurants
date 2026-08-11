import { Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-cream/10 pt-20 pb-10 container-px">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <p className="font-sans font-extrabold tracking-widest text-sm mb-2">
            MUKESHDEV
          </p>

          <h3 className="display-heading text-3xl md:text-4xl text-cream uppercase">
            The Orange Tree
            <br />
            Bar &amp; Grill
          </h3>

          <div className="flex gap-4 mt-6 text-cream/60">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/mukeshdevtech/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-orange transition-colors"
            >
              <Instagram size={18} />
            </a>

            {/* Linkedin */}
            <a
              href="https://www.linkedin.com/in/stiker-mukesh-kumar/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="linkedin"
              className="hover:text-orange transition-colors"
            >
              <Linkedin size={18} />
            </a>

            {/* Twitter / X */}
            <a
              href="https://x.com/JrMukeshKumar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="hover:text-orange transition-colors"
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* ...rest of your footer */}
      </div>
    </footer>
  );
}