import { Link } from 'react-router-dom';

export default function LegalFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-600">
            © {currentYear} MARGAGUI. Tous droits réservés.
          </p>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm">
            <Link
              to="/mentions-legales"
              className="text-gray-600 hover:text-[#7f017f] transition-colors"
            >
              Mentions légales
            </Link>
            <Link
              to="/politique-de-confidentialite"
              className="text-gray-600 hover:text-[#7f017f] transition-colors"
            >
              Politique de confidentialité
            </Link>
            <Link
              to="/conditions-utilisation"
              className="text-gray-600 hover:text-[#7f017f] transition-colors"
            >
              Conditions d'utilisation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
