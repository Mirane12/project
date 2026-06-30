import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SimpleFooter from '../components/SimpleFooter';

export default function TermsOfServicePage() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Conditions d'utilisation</h1>

          <div className="space-y-8 text-gray-700">
            <section>
              <p className="mb-4">
                Les présentes Conditions d'Utilisation régissent l'accès et l'utilisation de margagui.dj
                et l'ensemble de ses sous-domaines (incluant mais sans s'y limiter : job.margagui.dj,
                intelligence.margagui.dj, etc.) ainsi que des services proposés par Margagui SARL.
                En accédant à ces sites, vous acceptez sans réserve ces conditions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptation des conditions</h2>
              <p className="mb-3">
                L'utilisation de margagui.dj et de ses sous-domaines implique l'acceptation pleine et entière
                des présentes Conditions d'Utilisation. Si vous n'acceptez pas ces conditions, vous ne devez
                pas utiliser ces sites.
              </p>
              <p>
                Margagui SARL se réserve le droit de modifier ces conditions à tout moment. Les modifications
                entreront en vigueur dès leur publication sur les sites. Il est de votre responsabilité de
                consulter régulièrement ces conditions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Description des services</h2>
              <p className="mb-3">
                Margagui SARL propose des services de conseil et d'accompagnement en intelligence artificielle,
                notamment :
              </p>
              <ul className="list-disc pl-8 space-y-1">
                <li>Conseil en stratégie d'intégration de l'IA</li>
                <li>Développement de solutions d'IA personnalisées</li>
                <li>Formation et accompagnement des équipes</li>
                <li>Optimisation des processus métier par l'IA</li>
                <li>Audit et analyse de la maturité digitale</li>
              </ul>
              <p className="mt-3">
                Les détails spécifiques de chaque service sont définis dans les contrats individuels ou
                propositions commerciales établies avec chaque client.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Accès au site</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">3.1 Disponibilité</h3>
                  <p>
                    Nous nous efforçons de maintenir les sites accessibles 24h/24 et 7j/7. Toutefois, l'accès
                    peut être temporairement suspendu pour des raisons de maintenance, de mise à jour ou
                    en cas de force majeure. Margagui SARL ne saurait être tenue responsable des interruptions
                    de service.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">3.2 Prérequis techniques</h3>
                  <p className="mb-2">
                    L'accès aux sites nécessite :
                  </p>
                  <ul className="list-disc pl-8 space-y-1">
                    <li>Une connexion internet fonctionnelle</li>
                    <li>Un navigateur web récent et à jour</li>
                    <li>L'activation de JavaScript</li>
                    <li>L'acceptation des cookies essentiels</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">3.3 Sécurité</h3>
                  <p>
                    Vous êtes responsable de la sécurité de votre accès aux sites, notamment de la protection
                    de vos équipements contre tout virus ou logiciel malveillant. Vous vous engagez à ne pas
                    perturber ou tenter de perturber le fonctionnement des sites.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Utilisation du site</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">4.1 Utilisation autorisée</h3>
                  <p className="mb-2">Vous êtes autorisé à :</p>
                  <ul className="list-disc pl-8 space-y-1">
                    <li>Consulter les informations présentées sur les sites</li>
                    <li>Télécharger les documents mis à disposition</li>
                    <li>Nous contacter via les formulaires et coordonnées fournis</li>
                    <li>Partager les liens vers les pages des sites</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">4.2 Utilisations interdites</h3>
                  <p className="mb-2">Il est strictement interdit de :</p>
                  <ul className="list-disc pl-8 space-y-1">
                    <li>Utiliser les sites à des fins illégales ou non autorisées</li>
                    <li>Tenter d'accéder aux systèmes informatiques de manière non autorisée</li>
                    <li>Collecter des données personnelles d'autres utilisateurs</li>
                    <li>Diffuser des virus, malwares ou tout code malveillant</li>
                    <li>Usurper l'identité d'une autre personne ou entité</li>
                    <li>Reproduire, copier ou exploiter commercialement le contenu sans autorisation</li>
                    <li>Effectuer du web scraping ou toute extraction automatisée de données</li>
                    <li>Surcharger les serveurs par des requêtes excessives</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Propriété intellectuelle</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">5.1 Droits d'auteur</h3>
                  <p>
                    L'ensemble du contenu présent sur les sites (textes, images, logos, graphiques, vidéos,
                    code source, structure, design) est protégé par les droits de propriété intellectuelle
                    et appartient à Margagui SARL ou à ses partenaires.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">5.2 Marques</h3>
                  <p>
                    Les marques, logos et signes distinctifs reproduits sur les sites sont la propriété de
                    Margagui SARL. Toute reproduction ou utilisation sans autorisation préalable écrite
                    est interdite.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">5.3 Licence d'utilisation</h3>
                  <p>
                    Sauf mention contraire, aucune licence ni aucun droit d'utilisation n'est accordé
                    sur les éléments des sites. Toute utilisation nécessite une autorisation préalable
                    écrite de Margagui SARL.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Contenu utilisateur</h2>
              <p className="mb-3">
                Lorsque vous nous transmettez des informations via le formulaire de contact ou tout autre
                moyen de communication :
              </p>
              <ul className="list-disc pl-8 space-y-2">
                <li>
                  Vous garantissez que ces informations sont exactes et ne violent aucun droit de tiers
                </li>
                <li>
                  Vous nous accordez le droit d'utiliser ces informations dans le cadre de la fourniture
                  de nos services
                </li>
                <li>
                  Vous vous engagez à ne pas transmettre de contenu illicite, diffamatoire, offensant
                  ou contraire aux bonnes mœurs
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Liens hypertextes</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">7.1 Liens sortants</h3>
                  <p>
                    Les sites peuvent contenir des liens vers des sites tiers. Margagui SARL ne contrôle pas
                    ces sites et n'est pas responsable de leur contenu, de leur politique de confidentialité
                    ou de leurs pratiques. L'accès à ces sites se fait à vos propres risques.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">7.2 Liens entrants</h3>
                  <p>
                    La création de liens hypertextes vers les sites est autorisée sous réserve de ne pas
                    porter atteinte à l'image de Margagui SARL et de ne pas suggérer une affiliation
                    ou un partenariat inexistant. Les liens vers des pages internes nécessitent une
                    autorisation préalable.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Limitation de responsabilité</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">8.1 Contenu des sites</h3>
                  <p>
                    Margagui SARL s'efforce de fournir des informations exactes et à jour sur les sites.
                    Toutefois, nous ne garantissons pas l'exactitude, la complétude ou l'actualité des
                    informations. Le contenu est fourni "tel quel" sans garantie d'aucune sorte.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">8.2 Dommages indirects</h3>
                  <p>
                    Margagui SARL ne saurait être tenue responsable des dommages directs ou indirects
                    résultant de l'accès aux sites ou de leur utilisation, y compris la perte de données,
                    de profits ou tout autre préjudice.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">8.3 Cas de force majeure</h3>
                  <p>
                    Margagui SARL ne pourra être tenue responsable en cas d'inexécution de ses obligations
                    due à un événement de force majeure, incluant notamment les catastrophes naturelles,
                    pannes techniques, actions gouvernementales ou tout autre événement hors de notre contrôle.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Protection des données</h2>
              <p>
                Le traitement de vos données personnelles est régi par notre Politique de confidentialité,
                qui fait partie intégrante des présentes conditions. Nous vous invitons à la consulter
                pour comprendre comment nous collectons, utilisons et protégeons vos informations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Cookies</h2>
              <p>
                Les sites utilisent des cookies pour améliorer votre expérience. En continuant à naviguer
                sur les sites, vous acceptez l'utilisation de ces cookies conformément à notre politique
                de cookies détaillée dans notre Politique de confidentialité.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Résiliation</h2>
              <p className="mb-3">
                Margagui SARL se réserve le droit de :
              </p>
              <ul className="list-disc pl-8 space-y-1">
                <li>
                  Suspendre ou résilier votre accès aux sites en cas de violation de ces conditions
                </li>
                <li>
                  Modifier ou interrompre tout ou partie des services proposés
                </li>
                <li>
                  Supprimer tout contenu qui violerait ces conditions ou la législation en vigueur
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Droit applicable et juridiction</h2>
              <p className="mb-3">
                Les présentes Conditions d'Utilisation sont régies par le droit djiboutien. En cas de
                litige relatif à l'interprétation ou l'exécution de ces conditions, et à défaut de
                règlement amiable, les tribunaux de la République de Djibouti seront seuls compétents.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">13. Dispositions générales</h2>

              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">13.1 Divisibilité</h3>
                  <p>
                    Si une disposition de ces conditions est jugée invalide ou inapplicable, les autres
                    dispositions resteront en vigueur.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">13.2 Intégralité</h3>
                  <p>
                    Ces conditions constituent l'intégralité de l'accord entre vous et Margagui SARL
                    concernant l'utilisation des sites, et remplacent tous accords antérieurs.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">13.3 Renonciation</h3>
                  <p>
                    Le fait pour Margagui SARL de ne pas exercer un droit prévu par ces conditions ne
                    constitue pas une renonciation à ce droit.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">14. Contact</h2>
              <p className="mb-3">
                Pour toute question concernant ces Conditions d'Utilisation, vous pouvez nous contacter :
              </p>
              <div className="pl-4 space-y-1 bg-gray-50 p-4 rounded-lg mb-4">
                <p><strong>Margagui SARL</strong></p>
                <p>Email : <a href="mailto:contact@margagui.dj" className="text-[#7f017f] hover:underline">contact@margagui.dj</a></p>
                <p>Téléphone : +253 77 109 001</p>
                <p>Adresse : 5e étage, Salaam Tower, République de Djibouti</p>
              </div>
              <p className="mt-4 text-sm text-gray-600">
                En utilisant nos sites, vous reconnaissez avoir lu, compris et accepté ces Conditions
                d'Utilisation dans leur intégralité.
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
