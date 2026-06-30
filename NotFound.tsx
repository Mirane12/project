import { Home, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SimpleFooter from './SimpleFooter';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <div className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full text-center">
          <div className="relative mb-20 z-10">
            <h1 className="text-9xl md:text-[12rem] font-bold text-[#7f017f] opacity-20">
              404
            </h1>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 -mt-32 relative">

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Page introuvable
            </h2>

            <p className="text-lg text-gray-600 mb-8">
              Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.history.back()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#7f017f] border-2 border-[#7f017f] rounded-lg hover:bg-[#7f017f]/5 transition-colors font-medium"
              >
                <ArrowLeft size={20} />
                Page précédente
              </button>
              
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#7f017f] text-white rounded-lg hover:bg-[#6a016a] transition-colors font-medium"
              >
                <Home size={20} />
                Retour à l'accueil
              </Link>
            </div>
          </div>

          <p className="mt-8 text-gray-500 text-sm">
            Si vous pensez qu'il s'agit d'une erreur, n'hésitez pas à nous contacter.
          </p>
        </div>
      </div>

      <SimpleFooter />
    </div>
  );
}
