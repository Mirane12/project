import { Ticket, MessageCircle, FileText, Mail, FolderOpen, Sparkles } from 'lucide-react';

export default function Agents() {
  const agents = [
    {
      icon: Ticket,
      title: 'Automatisation des Tickets',
      features: [
        'Récupération des tickets à partir de divers canaux (email, chat, etc.)',
        'Extraction et enregistrement automatisé des informations des tickets',
        'Classification des tickets par priorité',
        'Envoi automatique de confirmations de création de tickets',
      ],
    },
    {
      icon: MessageCircle,
      title: 'Assistance à la clientèle',
      features: [
        'Répondre aux questions fréquentes',
        'Fournir des informations sur les produits/services',
        'Gérer les demandes de renseignements',
        'Interaction avec la base de données',
        'Orienter les clients vers des ressources spécifiques',
        'Collecter des informations préliminaires',
      ],
    },
    {
      icon: FileText,
      title: 'Automatisation des factures',
      features: [
        'Extraction intelligente des données',
        'Génération automatisée de factures',
        'Enregistrement et intégration simplifiée',
        'Classement organisé et sécurisé',
        'Notifications proactives',
        'Modèles personnalisables',
        'Accès multi-appareils',
      ],
    },
    {
      icon: Mail,
      title: 'Gestion des Emails',
      features: [
        'Gestion automatique des emails',
        'Filtrage des emails par type et priorité',
        'Génération de réponses selon le contenu des emails',
        'Archivage automatique des emails traités',
        'Suivi des emails pour éviter les oublis',
        'Personnalisation des réponses',
      ],
    },
    {
      icon: FolderOpen,
      title: 'Gestion des Documents Administratifs',
      features: [
        'Automatisation des documents',
        'Rédaction automatique des documents',
        'Classement organisé pour un accès facile',
        'Réduction des erreurs humaines dans le documentation',
        'Amélioration de la conformité avec les normes',
        'Gestion sécurisée des documents',
      ],
    },
    {
      icon: Sparkles,
      title: 'Développement des agents IA sur mesure',
      features: [
        'Analyse des besoins clients',
        'Conception d\'agents IA sur mesure',
        'Intégration dans les systèmes existants',
        'Formation et ajustement des agents IA',
        'Optimisation des performances des agents IA',
        'Mise à jour continue des agents IA',
      ],
    },
  ];

  return (
    <section id="agents" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Nos Agents IA
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Gagnez des heures sur les tâches répétitives chaque semaine avec un assistant alimenté par l'IA
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#7f017f]/10 rounded-lg mb-4">
                <agent.icon className="text-[#7f017f]" size={24} />
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-4">
                {agent.title}
              </h3>

              <ul className="space-y-2">
                {agent.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-[#7f017f] mt-0.5 flex-shrink-0">🔹</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4 text-sm">
            Besoin d'un agent IA personnalisé pour votre entreprise ?
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#7f017f] text-white font-medium text-sm rounded-md hover:bg-[#6a0166] transition-colors"
          >
            Discutons de votre projet
          </button>
        </div>
      </div>
    </section>
  );
}
