import { X } from 'lucide-react';

interface PrivacyPolicyProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPolicy({ isOpen, onClose }: PrivacyPolicyProps) {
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
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Politique de confidentialité</h1>

            <div className="space-y-8 text-gray-700">
              <section>
                <p className="mb-4">
                  Margagui SARL accorde une grande importance à la protection de vos données personnelles.
                  Cette politique de confidentialité décrit comment nous collectons, utilisons et protégeons
                  vos informations lorsque vous utilisez notre site web margagui.dj.
                </p>
                <p className="text-sm text-gray-600">
                  Dernière mise à jour : 19 janvier 2026
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Responsable du traitement</h2>
                <div className="pl-4 space-y-1">
                  <p><strong>Margagui SARL</strong></p>
                  <p>République de Djibouti</p>
                  <p>Email : contact@margagui.dj</p>
                  <p>Téléphone : +253 77 109 001</p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">2. Données collectées</h2>
                <p className="mb-3">Nous pouvons collecter les types de données suivants :</p>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">2.1 Données fournies directement</h3>
                    <ul className="list-disc pl-8 space-y-1">
                      <li>Nom et prénom</li>
                      <li>Adresse email</li>
                      <li>Numéro de téléphone</li>
                      <li>Société et poste occupé</li>
                      <li>Message et informations partagées via le formulaire de contact</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">2.2 Données collectées automatiquement</h3>
                    <ul className="list-disc pl-8 space-y-1">
                      <li>Adresse IP</li>
                      <li>Type de navigateur et version</li>
                      <li>Pages visitées et durée de visite</li>
                      <li>Source de référence</li>
                      <li>Données techniques de connexion</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Finalités du traitement</h2>
                <p className="mb-3">Vos données personnelles sont utilisées pour :</p>
                <ul className="list-disc pl-8 space-y-1">
                  <li>Répondre à vos demandes de contact et d'information</li>
                  <li>Vous fournir nos services de conseil en intelligence artificielle</li>
                  <li>Améliorer notre site web et nos services</li>
                  <li>Analyser l'utilisation du site et générer des statistiques</li>
                  <li>Respecter nos obligations légales et réglementaires</li>
                  <li>Vous envoyer des informations sur nos services (avec votre consentement)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Base légale du traitement</h2>
                <p className="mb-3">Le traitement de vos données repose sur :</p>
                <ul className="list-disc pl-8 space-y-1">
                  <li><strong>Votre consentement</strong> : pour l'envoi de communications marketing</li>
                  <li><strong>L'exécution d'un contrat</strong> : pour la fourniture de nos services</li>
                  <li><strong>Nos intérêts légitimes</strong> : pour l'amélioration de nos services et la sécurité du site</li>
                  <li><strong>Obligations légales</strong> : pour le respect des réglementations en vigueur</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">5. Partage des données</h2>
                <p className="mb-3">
                  Vos données personnelles ne sont ni vendues ni louées à des tiers. Elles peuvent être partagées uniquement avec :
                </p>
                <ul className="list-disc pl-8 space-y-1">
                  <li><strong>Prestataires de services</strong> : hébergement web, services d'analyse, outils de communication</li>
                  <li><strong>Autorités légales</strong> : si requis par la loi ou pour protéger nos droits</li>
                </ul>
                <p className="mt-3">
                  Tous nos prestataires sont tenus de respecter la confidentialité de vos données et de les utiliser
                  uniquement aux fins pour lesquelles elles leur sont communiquées.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">6. Conservation des données</h2>
                <p className="mb-3">Nous conservons vos données personnelles pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées :</p>
                <ul className="list-disc pl-8 space-y-1">
                  <li><strong>Demandes de contact</strong> : 3 ans à compter du dernier contact</li>
                  <li><strong>Contrats et services</strong> : durée du contrat + durée légale de prescription</li>
                  <li><strong>Données de navigation</strong> : 13 mois maximum</li>
                </ul>
                <p className="mt-3">
                  Au-delà de ces durées, vos données sont supprimées ou anonymisées.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">7. Sécurité des données</h2>
                <p className="mb-3">
                  Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger
                  vos données contre la perte, l'utilisation abusive, l'accès non autorisé, la divulgation,
                  l'altération ou la destruction :
                </p>
                <ul className="list-disc pl-8 space-y-1">
                  <li>Chiffrement des données sensibles</li>
                  <li>Protocole HTTPS sécurisé</li>
                  <li>Accès restreint aux données personnelles</li>
                  <li>Sauvegardes régulières</li>
                  <li>Surveillance et mise à jour des systèmes de sécurité</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">8. Vos droits</h2>
                <p className="mb-3">Conformément aux principes de protection des données, vous disposez des droits suivants :</p>
                <ul className="list-disc pl-8 space-y-2">
                  <li><strong>Droit d'accès</strong> : obtenir une copie de vos données personnelles</li>
                  <li><strong>Droit de rectification</strong> : corriger des données inexactes ou incomplètes</li>
                  <li><strong>Droit à l'effacement</strong> : demander la suppression de vos données</li>
                  <li><strong>Droit à la limitation</strong> : limiter le traitement de vos données</li>
                  <li><strong>Droit d'opposition</strong> : vous opposer au traitement de vos données</li>
                  <li><strong>Droit à la portabilité</strong> : recevoir vos données dans un format structuré</li>
                  <li><strong>Droit de retrait du consentement</strong> : retirer votre consentement à tout moment</li>
                </ul>
                <p className="mt-4">
                  Pour exercer ces droits, contactez-nous à : <a href="mailto:contact@margagui.dj" className="text-[#7f017f] hover:underline">contact@margagui.dj</a>
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">9. Cookies</h2>
                <p className="mb-3">
                  Notre site utilise des cookies pour améliorer votre expérience de navigation et analyser
                  le trafic. Les cookies sont de petits fichiers texte stockés sur votre appareil.
                </p>

                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Types de cookies utilisés :</h3>
                    <ul className="list-disc pl-8 space-y-1">
                      <li><strong>Cookies essentiels</strong> : nécessaires au fonctionnement du site</li>
                      <li><strong>Cookies analytiques</strong> : pour comprendre l'utilisation du site</li>
                      <li><strong>Cookies de performance</strong> : pour améliorer les performances du site</li>
                    </ul>
                  </div>

                  <p className="mt-3">
                    Vous pouvez configurer votre navigateur pour refuser les cookies ou être informé
                    lorsqu'un cookie est déposé. Notez que certaines fonctionnalités du site peuvent
                    être affectées si vous désactivez les cookies.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">10. Transferts de données</h2>
                <p>
                  Vos données personnelles sont principalement hébergées en Europe (Chypre) via notre
                  hébergeur Hostinger International Ltd. En cas de transfert vers des pays hors de
                  l'Union Européenne, nous nous assurons que des garanties appropriées sont mises en place
                  pour protéger vos données.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">11. Modifications de la politique</h2>
                <p>
                  Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment.
                  Toute modification sera publiée sur cette page avec une date de mise à jour actualisée.
                  Nous vous encourageons à consulter régulièrement cette page pour rester informé de nos
                  pratiques en matière de protection des données.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">12. Contact</h2>
                <p className="mb-3">
                  Pour toute question concernant cette politique de confidentialité ou le traitement
                  de vos données personnelles, vous pouvez nous contacter :
                </p>
                <div className="pl-4 space-y-1 mb-4">
                  <p><strong>Margagui SARL</strong></p>
                  <p>Email : <a href="mailto:contact@margagui.dj" className="text-[#7f017f] hover:underline">contact@margagui.dj</a></p>
                  <p>Téléphone : +253 77 109 001</p>
                  <p>Adresse : 5e étage, Salaam Tower, République de Djibouti</p>
                </div>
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
