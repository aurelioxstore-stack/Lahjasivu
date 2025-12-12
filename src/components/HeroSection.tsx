import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const scrollToNext = () => {
    const nextSection = document.getElementById('dossier');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section className="hidden md:flex min-h-screen flex-col items-center justify-center relative px-6 bg-gradient-to-b from-dark-lighter to-dark">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold text-gold mb-6 tracking-wider">
            MAURI MIKKOLA
          </h1>

          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl text-gold-light mb-8 tracking-wide">
            RATKAISIJA. DIPLOMAATTI. LEGENDA.
          </h2>

          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            Kun muut murtuvat paineen alla, hän vasta aloittaa. Oikeustieteen maisteri, HR-johtaja ja mies, jota mahdottomat tilanteet pelkäävät.
          </p>
        </div>

        <button
          onClick={scrollToNext}
          className="absolute bottom-12 animate-bounce text-gold hover:text-gold-light transition-colors duration-300"
          aria-label="Scroll to next section"
        >
          <ChevronDown size={48} />
        </button>
      </section>

      <section className="md:hidden min-h-screen flex flex-col items-center justify-center relative px-6 overflow-hidden">
        <img
          src="assets/503070116_10237850552351307_6553628395210134941_n.jpg"
          alt="Mauri Mikkola"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl font-bold text-gold tracking-wider drop-shadow-lg mb-4">
            MAURI MIKKOLA
          </h1>

          <h2 className="font-serif text-xl text-gold-light mb-6 tracking-wide drop-shadow-lg">
            RATKAISIJA. DIPLOMAATTI. LEGENDA.
          </h2>

          <p className="text-sm text-gray-200 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-lg">
            Kun muut murtuvat paineen alla, hän vasta aloittaa. Oikeustieteen maisteri, HR-johtaja ja mies, jota mahdottomat tilanteet pelkäävät.
          </p>
        </div>

        <button
          onClick={scrollToNext}
          className="absolute bottom-12 z-10 animate-bounce text-gold hover:text-gold-light transition-colors duration-300"
          aria-label="Scroll to next section"
        >
          <ChevronDown size={48} />
        </button>
      </section>
    </>
  );
}
