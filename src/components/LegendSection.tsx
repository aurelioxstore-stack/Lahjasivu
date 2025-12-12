import { Quote } from 'lucide-react';

export default function LegendSection() {
  const legends = [
    'Pakkaselle tulee kylmä, kun hän on paikalla.',
    'Kerran hän neuvotteli työehtosopimuksen karhun kanssa. Karhu suostui lyhentämään talviuniaan.',
    'Hänelle rikoslaki ei ole kirja, se on käyttöjärjestelmä.',
  ];

  return (
    <section className="min-h-screen py-20 px-6 bg-dark-lighter">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-5xl md:text-6xl text-gold text-center mb-4 tracking-wide">
          HUHUJA JA HAVAINTOJA
        </h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
        <p className="text-center text-gray-400 text-xl mb-16 italic">The Legend</p>

        <div className="space-y-8">
          {legends.map((legend, index) => (
            <div
              key={index}
              className="bg-dark border-l-4 border-gold p-8 rounded-r-lg hover:bg-dark-lighter transition-colors duration-300"
            >
              <div className="flex gap-6">
                <Quote className="text-gold flex-shrink-0 opacity-50" size={32} />
                <blockquote className="text-gray-200 text-xl md:text-2xl leading-relaxed font-light italic">
                  {legend}
                </blockquote>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
