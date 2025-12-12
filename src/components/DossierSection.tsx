import { GraduationCap, Briefcase, Zap, Shield } from 'lucide-react';

export default function DossierSection() {
  const serviceRecord = [
    {
      period: '2022',
      title: 'Henkilöstöjohtaja (vt.) & HR Director',
      organization: 'Oulun kaupunki (City of Oulu)',
      details: 'Johtavat roolit henkilöstöhallinnossa merkittävimmässä Pohjois-Suomen organisaatiossa.',
    },
    {
      period: '2018 – Nykyhetki',
      title: 'Palvelussuhdepäällikkö & HR Manager',
      organization: 'Oulun kaupunki',
      details: 'Operatiivinen johtaminen ja strateginen HR-kehittäminen, yli 6 vuotta yhtäjaksoisesti.',
    },
    {
      period: '2013 – 2018',
      title: 'Palvelussuhdepäällikkö & HR Manager',
      organization: 'Rovaniemen kaupunki',
      details: '5 vuotta raskaan sarjan operatiivista kokemusta Lapissa, arkitodellisuuden parissa.',
    },
    {
      period: 'Aiemmat operaatiot',
      title: 'Kehittämisrooli & Neuvottelija',
      organization: 'Kauhavan kaupunki & Palvelualojen ammattiliitto PAM ry',
      details: 'Tietoon keräämisen ja asiantuntijuuden rakentamisen vaihe.',
    },
  ];

  const education = [
    {
      period: '2009 – 2011',
      degree: 'Oikeustieteen Maisteri (LL.M.)',
      specialization: 'Rikosoikeus & Työoikeus',
      institution: 'Lapin yliopisto',
    },
    {
      period: '2006 – 2009',
      degree: 'Oikeusnotaari (LL.B.)',
      institution: 'Lapin yliopisto',
    },
  ];

  return (
    <section id="dossier" className="py-24 px-6 bg-dark-lighter">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-5xl md:text-6xl text-gold text-center mb-4 tracking-wide">
          THE DOSSIER
        </h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-12"></div>

        <div className="bg-dark border border-gold/30 p-8 rounded-lg mb-16">
          <p className="text-gold-light text-lg leading-relaxed">
            <span className="font-semibold">Tausta & Operatiivinen Kokemus:</span>
            {' '}
            Noin 20 vuoden tiedonkerääminen ja ammatillinen kehittyminen. Takanaan
            {' '}
            <span className="text-gold font-bold">yli 12 vuotta raskaan sarjan operatiivista kokemusta</span>
            {' '}
            kentältä Pohjois-Suomen johtavissa organisaatioissa. Joka päivä käytännön haasteet, ihmisen johtaminen
            ja monimutkaisten tilanteiden ratkaisu.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="font-serif text-3xl text-gold mb-8 flex items-center gap-3">
            <Shield size={32} className="text-gold" />
            Service Record
          </h3>
          <div className="space-y-4">
            {serviceRecord.map((position, index) => (
              <div
                key={index}
                className="bg-dark border border-dark-border p-6 rounded-lg hover:border-gold/60 transition-colors duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-4 mb-3">
                  <div className="flex-1">
                    <span className="text-gold font-bold text-lg">{position.period}</span>
                    <h4 className="text-gold-light font-serif text-xl mt-2">{position.title}</h4>
                    <p className="text-gold text-sm font-semibold mt-1">{position.organization}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-base leading-relaxed">{position.details}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="font-serif text-3xl text-gold mb-8 flex items-center gap-3">
            <GraduationCap size={32} className="text-gold" />
            Koulutus
          </h3>
          <div className="space-y-4">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-dark border border-dark-border p-6 rounded-lg hover:border-gold/60 transition-colors duration-300"
              >
                <span className="text-gold font-bold text-lg">{edu.period}</span>
                <h4 className="text-gold-light font-serif text-xl mt-2">{edu.degree}</h4>
                {edu.specialization && (
                  <p className="text-gray-300 text-base mt-2">
                    Erikoistuminen: <span className="text-gold">{edu.specialization}</span>
                  </p>
                )}
                <p className="text-gold text-sm font-semibold mt-2">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-gold-dark to-gold p-8 rounded-lg shadow-2xl">
          <div className="flex items-start gap-4">
            <Zap className="text-dark flex-shrink-0 mt-1" size={32} />
            <div>
              <h3 className="font-serif text-2xl text-dark mb-3">Supervoima</h3>
              <p className="text-dark-lighter text-lg leading-relaxed font-medium">
                Hänen supervoimansa on kyky pysyä täysin tyynenä tilanteissa, joissa muut olisivat jo haljenneet kahtia.
                Hän ratkaisee ongelman kuin ongelman, joista muut ovat jo solmussa. Kaksi vuosikymmentä ammatillisuutta,
                tutkinnot, ja jokainen päivä kentällä.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
