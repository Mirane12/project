import { X } from 'lucide-react';

interface LegalNoticeProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LegalNotice({ isOpen, onClose }: LegalNoticeProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm">
      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Fermer"
          >
            <X size={24} />
          </button>

          <div className="p-8 md:p-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Mentions légales</h1>

            <div className="space-y-8 text-gray-700">
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Éditeur du site</h2>
                <p className="mb-3">Le présent site est édité par :</p>
                <div className="pl-4 space-y-1">
                  <p><strong>Margagui SARL</strong></p>
                  <p>Forme juridique : Société à Responsabilité Limitée (SARL)</p>
                  <p>Pays : République de Djibouti</p>
                  <p>Responsable de la publication : Margagui SARL</p>
                  <p>Email : contact@margagui.dj</p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">2. Hébergement</h2>
                <p className="mb-3">Le site est hébergé par :</p>
                <div className="pl-4 space-y-1">
                  <p><strong>Hostinger International Ltd</strong></p>
                  <p>Adresse : 61 Lordou Vironos Street, 6023 Larnaca, Chypre</p>
                  <p>Site web : <a href="https://www.hostinger.com" target="_blank" rel="noopener noreferrer" className="text-[#7f017f] hover:underline">www.hostinger.com</a></p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Propriété intellectuelle</h2>
                <p className="mb-3">
                  L'ensemble du contenu présent sur le site margagui.dj (textes, images, graphismes, logo, icônes, sons, logiciels, code source, etc.) est la propriété exclusive de Margagui SARL, sauf mention contraire.
                </p>
                <p>
                  Toute reproduction, représentation, modification, publication ou adaptation, totale ou partielle, de ces éléments, par quelque moyen que ce soit, est interdite sans l'autorisation écrite préalable de Margagui SARL.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Données personnelles</h2>
                <p className="mb-3">
                  Le site peut être amené à collecter des données personnelles (formulaire de contact, email, statistiques, etc.).
                </p>
                <p className="mb-3">Ces données sont utilisées uniquement dans le cadre :</p>
                <ul className="list-disc pl-8 space-y-1 mb-3">
                  <li>de la communication avec les utilisateurs,</li>
                  <li>de l'amélioration du site et des services proposés.</li>
                </ul>
                <p className="mb-3">Les données ne sont ni vendues ni cédées à des tiers.</p>
                <p>
                  Conformément aux principes de protection des données, l'utilisateur dispose d'un droit d'accès, de rectification et de suppression de ses données personnelles en adressant une demande à l'éditeur du site.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">5. Cookies</h2>
                <p className="mb-3">
                  Le site margagui.dj peut utiliser des cookies à des fins de fonctionnement et de statistiques.
                </p>
                <p>
                  L'utilisateur peut configurer son navigateur pour refuser tout ou partie des cookies.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">6. Droit applicable</h2>
                <p className="mb-3">
                  Le présent site est soumis au droit en vigueur en République de Djibouti.
                </p>
                <p>
                  En cas de litige, une solution amiable sera recherchée avant toute action judiciaire.
                </p>
              </section>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={onClose}
                className="px-6 py-2 bg-[#7f017f] text-white font-medium rounded-md hover:bg-[#6a0166] transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
