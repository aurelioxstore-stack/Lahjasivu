import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="min-h-screen py-20 px-6 bg-dark flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <h2 className="font-serif text-4xl md:text-5xl text-gold text-center mb-4 tracking-wide">
          TARVITSETKO MIEHEN VAIKEISIIN PAIKKOIHIN?
        </h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-16"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {submitted ? (
            <div className="bg-gold/10 border border-gold p-12 rounded-lg text-center md:col-span-2">
              <CheckCircle className="text-gold mx-auto mb-4" size={64} />
              <p className="text-gold text-2xl font-serif">Viesti vastaanotettu.</p>
              <p className="text-gray-300 mt-4">Mauri ottaa yhteyttä kun tilanne vaatii.</p>
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gold-light text-lg mb-2 font-medium">
                    Nimi
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark-lighter border border-dark-border text-white px-6 py-4 rounded-lg focus:outline-none focus:border-gold transition-colors duration-300 text-lg"
                    placeholder="Nimesi"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gold-light text-lg mb-2 font-medium">
                    Sähköposti
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark-lighter border border-dark-border text-white px-6 py-4 rounded-lg focus:outline-none focus:border-gold transition-colors duration-300 text-lg"
                    placeholder="sahkoposti@esimerkki.fi"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-gold-light text-lg mb-2 font-medium">
                    Tehtävän kuvaus
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-dark-lighter border border-dark-border text-white px-6 py-4 rounded-lg focus:outline-none focus:border-gold transition-colors duration-300 text-lg resize-none"
                    placeholder="Kuvaile tilanne..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-light text-dark font-bold py-5 px-8 rounded-lg transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-3 text-lg tracking-wide shadow-lg hover:shadow-gold/50"
                >
                  <Send size={24} />
                  LÄHETÄ AVUNPYYNTÖ
                </button>
              </form>

              <div className="hidden md:block">
                <img
                  src="assets/503070116_10237850552351307_6553628395210134941_n.jpg"
                  alt="Mauri Mikkola"
                  className="w-full h-auto rounded-lg shadow-2xl border border-gold/20 object-cover"
                />
              </div>
            </>
          )}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm">
            © 2024 Mauri Mikkola. Kaikki oikeudet pidätetään.
          </p>
        </div>
      </div>
    </section>
  );
}
