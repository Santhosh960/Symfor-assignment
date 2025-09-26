import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl text-black font-bold text-primary">Foodieland</Link>
        <nav className="hidden md:flex text-black space-x-6">
          {['Home', 'Menu', 'About', 'Contact'].map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} className="hover:text-primary transition">
              {item}
            </Link>
          ))}
        </nav>
        <button className="md:hidden text-black-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}