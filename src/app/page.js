import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Menu from '@/components/Menu';
import Category from '@/components/Category';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Category/>
        <Menu />
        <Features />
        <Footer/>
      </main>
    </div>
  );
}