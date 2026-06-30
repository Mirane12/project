import { ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Qu'est-ce que Margagui et quels services proposez-vous ?",
      answer: "Margagui est une entreprise spécialisée en intelligence artificielle basée à Djibouti. Nous proposons des solutions complètes incluant le développement de modèles d'IA personnalisés (machine learning, deep learning, NLP, computer vision), l'analyse de données et business intelligence, l'automatisation des processus métier, le développement sur mesure, l'infrastructure cloud sécurisée, et le conseil stratégique en transformation digitale. Notre mission est de démocratiser l'accès aux technologies d'IA pour toutes les entreprises."
    },
    {
      question: "Quelles sont les technologies d'intelligence artificielle que vous maîtrisez ?",
      answer: "Nous maîtrisons un large éventail de technologies d'IA incluant le machine learning (apprentissage supervisé et non supervisé), le deep learning (réseaux de neurones profonds), le traitement du langage naturel (NLP), la computer vision, l'analyse prédictive, les systèmes de recommandation, le reinforcement learning, et les agents IA. Nous utilisons des frameworks modernes comme TensorFlow, PyTorch, scikit-learn, et des outils MLOps pour le déploiement et la maintenance de modèles en production."
    },
    {
      question: "Combien de temps faut-il pour développer une solution d'IA personnalisée ?",
      answer: "La durée varie selon la complexité du projet. Un proof of concept (POC) peut prendre 2 à 4 semaines. Un MVP (produit minimum viable) nécessite généralement 2 à 3 mois. Un déploiement complet en production peut prendre 3 à 6 mois. Notre approche agile nous permet de livrer des résultats progressifs et de nous adapter rapidement à vos besoins. Nous commençons toujours par une phase de découverte pour évaluer précisément le scope et le calendrier de votre projet."
    },
    {
      question: "Quel est le coût d'un projet d'intelligence artificielle avec Margagui ?",
      answer: "Les coûts varient selon plusieurs facteurs : la complexité du problème, le volume de données à traiter, les technologies requises, et l'infrastructure nécessaire. Nous proposons des tarifs compétitifs et transparents. Un POC commence généralement à partir de quelques milliers de dollars. Pour un projet complet, les budgets peuvent varier de 10 000 à 100 000+ dollars. Nous offrons une consultation gratuite pour évaluer vos besoins et vous fournir une estimation détaillée adaptée à votre budget."
    },
    {
      question: "Avez-vous besoin d'avoir déjà des données pour commencer un projet d'IA ?",
      answer: "Idéalement oui, mais ce n'est pas obligatoire. Si vous avez des données existantes, nous pouvons les analyser et les exploiter. Si vous n'en avez pas, nous pouvons vous aider à mettre en place une stratégie de collecte de données, utiliser des données publiques, du web scraping (légal), ou des techniques de génération de données synthétiques. Nous évaluons également la qualité et la quantité de données nécessaires pour atteindre vos objectifs et vous guidons dans leur préparation."
    },
    {
      question: "Comment garantissez-vous la sécurité et la confidentialité de nos données ?",
      answer: "La sécurité est notre priorité absolue. Nous appliquons les meilleures pratiques de l'industrie : chiffrement des données au repos et en transit, contrôle d'accès strict, infrastructure sécurisée (cloud ou on-premise selon vos besoins), conformité RGPD et autres réglementations, audits de sécurité réguliers, et signature d'accords de confidentialité (NDA). Vos données restent votre propriété et nous ne les utilisons jamais pour d'autres projets sans votre autorisation explicite."
    },
    {
      question: "Proposez-vous de la formation et du support après le déploiement ?",
      answer: "Absolument. Nous offrons une formation complète pour vos équipes sur l'utilisation et la maintenance de la solution déployée. Notre support inclut : documentation technique détaillée, sessions de formation personnalisées, support technique continu, maintenance et mises à jour régulières, monitoring des performances, et possibilité de contrats de support à long terme. Nous croyons en un partenariat durable et restons disponibles pour vous accompagner dans l'évolution de votre solution."
    },
    {
      question: "Travaillez-vous avec des entreprises de toutes tailles ?",
      answer: "Oui, nous accompagnons aussi bien les startups que les PME et les grandes entreprises. Notre approche flexible nous permet de nous adapter à vos ressources et objectifs. Pour les startups et PME, nous proposons des solutions scalables qui grandissent avec vous. Pour les grandes entreprises, nous gérons des projets complexes à grande échelle. Notre objectif est de démocratiser l'accès à l'IA, quelle que soit la taille de votre organisation."
    },
    {
      question: "Dans quels secteurs d'activité avez-vous de l'expérience ?",
      answer: "Notre expertise s'étend à de nombreux secteurs : finance et banque (détection de fraude, scoring crédit), e-commerce (recommandation produits, optimisation prix), santé (diagnostic assisté, analyse médicale), logistique (optimisation routes, prévision demande), télécommunications (analyse churn, service client), agriculture (agriculture de précision), et plus encore. Nous adaptons nos solutions aux spécificités de chaque industrie et aux réglementations applicables."
    },
    {
      question: "Puis-je commencer par un projet pilote avant de m'engager sur une solution complète ?",
      answer: "Absolument, c'est même recommandé. Nous proposons systématiquement de commencer par un proof of concept (POC) pour valider la faisabilité technique et la valeur business. Cette approche permet de tester l'approche avec un investissement limité, démontrer les résultats rapidement, et ajuster la stratégie avant le déploiement complet. Un POC réussi facilite l'obtention du buy-in des parties prenantes et permet une planification plus précise des phases suivantes."
    }
  ];

  useEffect(() => {
    const faqSchema = document.createElement('script');
    faqSchema.type = 'application/ld+json';
    faqSchema.innerHTML = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
    document.head.appendChild(faqSchema);

    return () => {
      if (faqSchema.parentNode) {
        faqSchema.parentNode.removeChild(faqSchema);
      }
    };
  }, []);

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Questions fréquentes
          </h2>
          <p className="text-lg text-gray-600">
            Tout ce que vous devez savoir sur nos services d'intelligence artificielle
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className={`flex-shrink-0 text-[#7f017f] transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gray-50 rounded-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Vous avez d'autres questions ?
          </h3>
          <p className="text-gray-600 mb-4">
            Notre équipe est là pour répondre à toutes vos interrogations sur nos solutions d'IA
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#7f017f] text-white font-medium rounded-md hover:bg-[#6a0166] transition-colors"
          >
            Contactez-nous
          </button>
        </div>
      </div>
    </section>
  );
}
