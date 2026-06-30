import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#7f017f] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* 🔹 TOP SECTION */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 mb-8">

          {/* LOGO + DESCRIPTION */}
          <div>
            <img
              src="/powered_by_logo_white_croped_noBg.png"
              alt="Margagui Logo"
              className="h-10 w-auto mb-4"
            />

            <p className="text-[#eee] leading-relaxed mb-4">
              Votre partenaire de confiance pour exploiter la puissance de l'intelligence artificielle
              et transformer votre entreprise.
            </p>

            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-[#330126] rounded-lg flex items-center justify-center hover:bg-[#66014c] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-[#330126] rounded-lg flex items-center justify-center hover:bg-[#66014c] transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-[#330126] rounded-lg flex items-center justify-center hover:bg-[#66014c] transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>

            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white">
                  Solutions IA
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white">
                  Data Analytics
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white">
                  Automatisation
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white">
                  Développement
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white">
                  Conseil stratégique
                </button>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>

            <ul className="space-y-3">
              <li className="flex gap-3">
                <Mail size={18} />
                <a href="mailto:hello@margagui.dj" className="hover:text-white">
                  hello@margagui.dj
                </a>
              </li>

              <li className="flex gap-3">
                <Phone size={18} />
                <a href="tel:+25377109001" className="hover:text-white">
                  +253 77 109 001
                </a>
              </li>

              <li className="flex gap-3">
                <MapPin size={18} />
                <span>5e étage, Salaam Tower</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 🔹 BOTTOM SECTION */}
        <div className="border-t border-[#eee] pt-8">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-sm text-[#bbb]">
              © {currentYear} MARGAGUI. Tous droits réservés.
            </p>

            <div className="flex gap-6 text-sm">
              <Link to="/mentions-legales" className="hover:text-white">
                Mentions légales
              </Link>

              <Link to="/politique-de-confidentialite" className="hover:text-white">
                Politique de confidentialité
              </Link>

              <Link to="/conditions-utilisation" className="hover:text-white">
                Conditions d'utilisation
              </Link>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}