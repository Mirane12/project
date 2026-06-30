import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SimpleFooter from '../components/SimpleFooter';

export default function LegalNoticePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-[#7f017f] hover:text-[#6a0166] transition-colors font-medium"
          >
            <ArrowLeft size={20} />
            Retour à l'accueil
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Mentions légales</h1>

          <div className="space-y-8 text-gray-700">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Éditeur des sites</h2>
              <p className="mb-3">
                Les présents sites (margagui.dj et l'ensemble de ses sous-domaines, incluant mais sans s'y limiter :
                job.margagui.dj, intelligence.margagui.dj, etc.) sont édités par :
              </p>
              <div className="pl-4 space-y-1 bg-gray-50 p-4 rounded-lg">
                <p><strong>Margagui SARL</strong></p>
                <p>Forme juridique : Société à Responsabilité Limitée (SARL)</p>
                <p>Pays : République de Djibouti</p>
                <p>Responsable de la publication : Margagui SARL</p>
                <p>Email : contact@margagui.dj</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Hébergement</h2>
              <p className="mb-3">Les sites sont hébergés par :</p>
              <div className="pl-4 space-y-1 bg-gray-50 p-4 rounded-lg">
                <p><strong>Hostinger International Ltd</strong></p>
                <p>Adresse : 61 Lordou Vironos Street, 6023 Larnaca, Chypre</p>
                <p>Site web : <a href="https://www.hostinger.com" target="_blank" rel="noopener noreferrer" className="text-[#7f017f] hover:underline">www.hostinger.com</a></p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Propriété intellectuelle</h2>
              <p className="mb-3">
                L'ensemble du contenu présent sur margagui.dj et tous ses sous-domaines (textes, images, graphismes, logo, icônes, sons, logiciels, code source, etc.) est la propriété exclusive de Margagui SARL, sauf mention contraire.
              </p>
              <p>
                Toute reproduction, représentation, modification, publication ou adaptation, totale ou partielle, de ces éléments, par quelque moyen que ce soit, est interdite sans l'autorisation écrite préalable de Margagui SARL.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Données personnelles</h2>
              <p className="mb-3">
                Les sites peuvent être amenés à collecter des données personnelles (formulaire de contact, email, statistiques, etc.).
              </p>
              <p className="mb-3">Ces données sont utilisées uniquement dans le cadre :</p>
              <ul className="list-disc pl-8 space-y-1 mb-3">
                <li>de la communication avec les utilisateurs,</li>
                <li>de l'amélioration des sites et des services proposés.</li>
              </ul>
              <p className="mb-3">Les données ne sont ni vendues ni cédées à des tiers.</p>
              <p>
                Conformément aux principes de protection des données, l'utilisateur dispose d'un droit d'accès, de rectification et de suppression de ses données personnelles en adressant une demande à l'éditeur.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Cookies</h2>
              <p className="mb-3">
                Les sites margagui.dj et ses sous-domaines peuvent utiliser des cookies à des fins de fonctionnement et de statistiques.
              </p>
              <p>
                L'utilisateur peut configurer son navigateur pour refuser tout ou partie des cookies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Droit applicable</h2>
              <p className="mb-3">
                Les présents sites sont soumis au droit en vigueur en République de Djibouti.
              </p>
              <p>
                En cas de litige, une solution amiable sera recherchée avant toute action judiciaire.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Limitation de responsabilité</h2>
              <p className="mb-3">
                Margagui SARL s'efforce de fournir des informations aussi précises que possible. Toutefois, elle ne pourra être tenue responsable des omissions, des inexactitudes et des carences dans la mise à jour, qu'elles soient de son fait ou du fait de tiers partenaires qui lui fournissent ces informations.
              </p>
              <p>
                Margagui SARL ne pourra être tenue responsable des dommages directs ou indirects découlant de l'utilisation de margagui.dj et de ses sous-domaines.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Liens hypertextes</h2>
              <p className="mb-3">
                Les sites margagui.dj et ses sous-domaines peuvent contenir des liens hypertextes vers d'autres sites présents sur le réseau Internet. Les liens vers ces ressources vous font quitter les sites de Margagui SARL.
              </p>
              <p>
                Margagui SARL n'a pas de contrôle sur ces sites et décline toute responsabilité quant à l'accès, au contenu ou à l'utilisation de ces sites, ainsi qu'aux dommages pouvant en résulter.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Évolution des mentions légales</h2>
              <p>
                Margagui SARL se réserve le droit de modifier les présentes mentions légales à tout moment. Il est donc conseillé à l'utilisateur de les consulter régulièrement.
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2.5 bg-[#7f017f] text-white font-medium rounded-md hover:bg-[#6a0166] transition-colors"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      </div>

      <SimpleFooter />
    </div>
  );
}
