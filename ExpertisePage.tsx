import Header from '../components/Header';
import Expertise from '../components/Expertise';
import Footer from '../components/Footer';

export default function ExpertisePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">

      <Header />

      <main className="flex-grow">
        <Expertise />
      </main>

      <Footer />

    </div>
  );
}