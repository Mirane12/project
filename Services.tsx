import { Brain, BarChart3, Workflow, Code, Shield, Lightbulb } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Brain,
      title: 'Solutions basées sur l\'IA',
      description: 'Développement de modèles d\'IA personnalisés pour répondre à vos défis métier spécifiques : reconnaissance d\'images, traitement du langage naturel, prédiction, recommandation et plus encore.',
      features: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP'],
    },
    {
      icon: BarChart3,
      title: 'Informations basées sur les données',
      description: 'Exploitez vos données pour prendre des décisions éclairées. Nous transformons vos données brutes en insights actionnables grâce à des analyses avancées et des tableaux de bord intuitifs.',
      features: ['Business Intelligence', 'Analyse prédictive', 'Data Visualization', 'Reporting'],
    },
    {
      icon: Workflow,
      title: 'Automatisation des flux de travail',
      description: 'Optimisez vos processus métier en automatisant les tâches répétitives et chronophages. Gagnez en efficacité et réduisez les erreurs humaines grâce à l\'automatisation intelligente.',
      features: ['RPA', 'Process Mining', 'Optimisation', 'Intégration'],
    },
    {
      icon: Code,
      title: 'Développement d\'IA personnalisé',
      description: 'Conception et développement de solutions sur mesure adaptées à votre secteur d\'activité et vos objectifs. De la POC au déploiement en production, nous vous accompagnons à chaque étape.',
      features: ['Architecture', 'Prototypage', 'Développement', 'Déploiement'],
    },
    {
      icon: Shield,
      title: 'Infrastructure sécurisée et évolutive',
      description: 'Mise en place d\'infrastructures robustes, sécurisées et scalables pour héberger vos solutions d\'IA. Cloud, on-premise ou hybride, nous adaptons l\'infrastructure à vos besoins.',
      features: ['Cloud Architecture', 'Sécurité', 'Performance', 'Scalabilité'],
    },
    {
      icon: Lightbulb,
      title: 'Conseil et stratégie IA',
      description: 'Accompagnement stratégique pour identifier les opportunités d\'IA dans votre organisation. Nous vous aidons à définir une roadmap claire et à prioriser vos investissements.',
      features: ['Audit', 'Stratégie', 'Formation', 'Change Management'],
    },
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Nos services
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Solutions d'intelligence artificielle complètes pour accompagner votre transformation digitale : machine learning, data analytics, automatisation et conseil stratégique
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#7f017f]/10 rounded-lg mb-4">
                <service.icon className="text-[#7f017f]" size={24} />
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {service.title}
              </h3>

              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4 text-sm">
            Vous ne trouvez pas ce que vous cherchez ?
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#7f017f] text-white font-medium text-sm rounded-md hover:bg-[#6a0166] transition-colors"
          >
            Contactez-nous pour un projet sur mesure
          </button>
        </div>
      </div>
    </section>
  );
}
