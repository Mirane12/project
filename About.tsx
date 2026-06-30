import { Target, Heart, Lightbulb, Users, CheckCircle } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'Nous visons l\'excellence dans chaque projet, en délivrant des solutions qui dépassent les attentes.',
    },
    {
      icon: Heart,
      title: 'Engagement',
      description: 'Nous nous engageons pleinement aux côtés de nos clients pour garantir leur succès.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Nous restons à la pointe de la technologie pour offrir les solutions les plus avancées.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Nous travaillons en partenariat étroit avec nos clients pour des résultats optimaux.',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            À propos de Margagui
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Expert en intelligence artificielle à Djibouti avec une vision innovante de la transformation digitale au service des entreprises
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Notre mission</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Margagui est une entreprise innovante spécialisée en intelligence artificielle basée à Djibouti.
              Notre mission est de démocratiser l'accès aux technologies d'IA avancées (machine learning, deep learning, NLP, computer vision)
              et de permettre à toutes les entreprises, quelle que soit leur taille, de bénéficier de cette révolution technologique
              pour transformer leurs opérations et accélérer leur croissance.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Nous croyons que l'intelligence artificielle n'est pas seulement une technologie, mais un catalyseur de changement stratégique
              qui peut transformer la façon dont les entreprises opèrent, innovent et se développent.
              Notre approche combine expertise technique pointue en IA, méthodologie agile et compréhension approfondie des enjeux métier.
              Nous développons des solutions sur mesure centrées sur vos besoins réels et vos objectifs business concrets.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Notre équipe passionnée et dynamique combine des compétences techniques de haut niveau en data science, machine learning et développement logiciel
              avec une volonté d'apprendre et de s'adapter constamment aux évolutions rapides de l'IA.
              De la preuve de concept au déploiement en production, nous créons des solutions qui génèrent une valeur mesurable,
              avec un focus sur la sécurité, la performance et la scalabilité de vos projets d'intelligence artificielle.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 lg:p-12 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Pourquoi nous choisir ?</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="flex-shrink-0 text-[#7f017f] mt-0.5" size={20} />
                <span className="text-gray-700">Approche fraîche et innovante des technologies d'IA</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="flex-shrink-0 text-[#7f017f] mt-0.5" size={20} />
                <span className="text-gray-700">Solutions personnalisées adaptées à vos besoins spécifiques</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="flex-shrink-0 text-[#7f017f] mt-0.5" size={20} />
                <span className="text-gray-700">Agilité et réactivité pour s'adapter rapidement à vos projets</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="flex-shrink-0 text-[#7f017f] mt-0.5" size={20} />
                <span className="text-gray-700">Engagement total pour votre réussite et votre satisfaction</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="flex-shrink-0 text-[#7f017f] mt-0.5" size={20} />
                <span className="text-gray-700">Tarifs compétitifs et transparents pour tous vos projets</span>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Nos valeurs</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg border border-gray-200">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#7f017f]/10 rounded-lg mb-4">
                  <value.icon className="text-[#7f017f]" size={24} />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
