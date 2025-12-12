import { Target, Tent, Mountain } from 'lucide-react';

export default function FieldOperations() {
  const skills = [
    {
      icon: Target,
      title: 'Tarkka-ampuja',
      description: 'Kokenut metsästäjä (Nisäkkäistä, epäoikeudenmukaisuuksiin). Metsästää taidolla, ei onnella.',
    },
    {
      icon: Tent,
      title: 'Selviytyjä',
      description: 'Selviää useita päiviä pienellä 20 neliömetrin saarella, jopa läpi myrskyn.',
    },
    {
      icon: Mountain,
      title: 'Sisu',
      description: 'Hän valitsee reitin, jota muut eivät uskalla kulkea (huvikseen).',
    },
  ];

  return (
    <section className="min-h-screen py-20 px-6 bg-dark">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-5xl md:text-6xl text-gold text-center mb-4 tracking-wide">
          FIELD OPERATIONS
        </h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
        <p className="text-center text-gray-400 text-xl mb-16 italic">Erätaidot & Selviytyminen</p>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="bg-dark-lighter border-2 border-dark-border p-8 rounded-lg text-center hover:border-gold hover:shadow-2xl hover:shadow-gold/20 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex justify-center mb-6">
                  <div className="bg-gold/10 p-6 rounded-full">
                    <Icon className="text-gold" size={48} />
                  </div>
                </div>
                <h3 className="font-serif text-2xl text-gold-light mb-4">{skill.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{skill.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
