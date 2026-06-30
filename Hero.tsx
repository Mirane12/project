import { ArrowRight, Award, Headphones, Zap } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Exploitez la puissance de l'IA pour transformer votre entreprise
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
            Margagui développe des solutions d'intelligence artificielle sur mesure à Djibouti : machine learning, deep learning, computer vision, NLP, data analytics et automatisation.
            Nous aidons les organisations à atteindre de nouveaux niveaux d'efficacité, d'innovation et de croissance grâce à l'IA.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#7f017f] text-white font-medium rounded-md hover:bg-[#6a0166] transition-colors"
            >
              Démarrer un projet
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => {
                const element = document.getElementById('services');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-gray-900 font-medium rounded-md border border-gray-300 hover:border-gray-400 transition-colors"
            >
              Découvrir nos services
            </button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-12 h-12 flex items-center justify-center bg-[#7f017f]/10 rounded-lg mb-4">
              <Award className="text-[#7f017f]" size={24} />
            </div>
            <div className="text-sm font-medium text-gray-900 mb-1">Engagement qualité</div>
            <div className="text-sm text-gray-600">Excellence dans chaque projet</div>
          </div>
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-12 h-12 flex items-center justify-center bg-[#7f017f]/10 rounded-lg mb-4">
              <Headphones className="text-[#7f017f]" size={24} />
            </div>
            <div className="text-sm font-medium text-gray-900 mb-1">Support disponible</div>
            <div className="text-sm text-gray-600">Accompagnement continu</div>
          </div>
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-12 h-12 flex items-center justify-center bg-[#7f017f]/10 rounded-lg mb-4">
              <Zap className="text-[#7f017f]" size={24} />
            </div>
            <div className="text-sm font-medium text-gray-900 mb-1">Approche agile</div>
            <div className="text-sm text-gray-600">Réactivité et innovation</div>
          </div>
        </div>
      </div>
    </section>
  );
}
