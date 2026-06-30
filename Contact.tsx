import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Contactez-nous
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discutons de votre projet et découvrons comment l'IA peut transformer votre entreprise
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Démarrez votre transformation IA
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Notre équipe est à votre disposition pour échanger sur vos besoins et vous proposer
              des solutions adaptées. Que vous ayez un projet précis en tête ou que vous souhaitiez
              explorer les possibilités offertes par l'IA, nous sommes là pour vous accompagner.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#7f017f]/10 rounded-lg mb-4">
                <Mail className="text-[#7f017f]" size={22} />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Email</h4>
              <a
                href="mailto:contact@margagui.com"
                className="text-sm text-gray-600 hover:text-[#7f017f] transition-colors"
              >
                hello@margagui.dj
              </a>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#7f017f]/10 rounded-lg mb-4">
                <Phone className="text-[#7f017f]" size={22} />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Téléphone</h4>
              <a
                href="tel:+25377109001"
                className="text-sm text-gray-600 hover:text-[#7f017f] transition-colors"
              >
                +253 77 109 001
              </a>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#7f017f]/10 rounded-lg mb-4">
                <MapPin className="text-[#7f017f]" size={22} />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Localisation</h4>
              <p className="text-sm text-gray-600">
                5e étage, Salaam Tower
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
