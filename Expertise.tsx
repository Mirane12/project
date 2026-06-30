import { Database, Cloud, Cpu, GitBranch } from 'lucide-react';

export default function Expertise() {
  const technologies = [
    {
      category: 'Intelligence Artificielle',
      icon: Cpu,
      items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Keras', 'Hugging Face', 'OpenAI'],
    },
    {
      category: 'Cloud & Infrastructure',
      icon: Cloud,
      items: ['AWS', 'Azure', 'Google Cloud', 'Kubernetes', 'Docker', 'Terraform'],
    },
    {
      category: 'Données & Analytics',
      icon: Database,
      items: ['PostgreSQL', 'MongoDB', 'Redis', 'Apache Spark', 'Airflow', 'Snowflake'],
    },
    {
      category: 'Développement',
      icon: GitBranch,
      items: ['Python', 'TypeScript', 'React', 'Node.js', 'FastAPI', 'GraphQL'],
    },
  ];

  const commitments = [
    'Sécurité et confidentialité des données garanties',
    'Conformité RGPD et normes de protection',
    'Formation continue aux dernières technologies',
    'Méthodologies de développement éprouvées',
  ];

  return (
    <section id="expertise" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* TITRE */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Notre expertise technique
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nous maîtrisons les technologies d'intelligence artificielle et les frameworks les plus avancés.
          </p>
        </div>

        {/* TECHNOLOGIES */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {technologies.map((tech, index) => (
            <div key={index} className="bg-white rounded-lg p-6 border border-gray-200">

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#7f017f]/10 rounded-lg flex items-center justify-center">
                  <tech.icon className="text-[#7f017f]" size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{tech.category}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {tech.items.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-md"
                  >
                    {item}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* ENGAGEMENTS */}
        <div className="bg-[#7f017f] rounded-lg p-8 text-white">
          <h3 className="text-2xl font-bold text-center mb-6">
            Nos engagements
          </h3>

          <div className="grid sm:grid-cols-2 gap-3">
            {commitments.map((item, i) => (
              <div key={i} className="flex gap-3 bg-white/10 p-4 rounded-md">
                <span>✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}