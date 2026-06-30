import Header from '../components/Header';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">

      <Header />

      <main className="flex-grow">
        <Contact />
      </main>

      <Footer />

    </div>
  );
}