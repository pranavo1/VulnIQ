import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PageLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-gray-950 dark:bg-[#090909] dark:text-white">
      <Navbar />

      <main className="mx-auto min-h-[70vh] w-full max-w-7xl px-5 py-12 md:py-16">
        {children}
      </main>

      <Footer />
    </div>
  );
}