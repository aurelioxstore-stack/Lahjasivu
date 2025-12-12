import { useState } from 'react';
import { Lock, Snowflake } from 'lucide-react';

interface ChristmasGateProps {
  onUnlock: () => void;
}

export default function ChristmasGate({ onUnlock }: ChristmasGateProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'isipossu') {
      onUnlock();
    } else {
      setError(true);
      setPassword('');
      setTimeout(() => setError(false), 2000);
    }
  };

  const snowflakes = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 8 + Math.random() * 4,
  }));

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-b from-red-900 via-red-800 to-green-900"></div>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 text-6xl">🎄</div>
        <div className="absolute top-20 right-20 text-6xl">🎅</div>
        <div className="absolute bottom-20 left-1/4 text-5xl">🎁</div>
        <div className="absolute bottom-10 right-1/4 text-6xl">⛄</div>
        <div className="absolute top-1/3 right-10 text-5xl">🕯️</div>
        <div className="absolute bottom-1/3 right-20 text-5xl">🔔</div>
      </div>

      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute pointer-events-none animate-pulse"
          style={{
            left: `${flake.left}%`,
            top: '-20px',
            animation: `fall ${flake.duration}s linear ${flake.delay}s infinite`,
          }}
        >
          <Snowflake size={24} className="text-white opacity-70" />
        </div>
      ))}

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>

      <div className="relative z-10 text-center px-6 max-w-md">
        <h1 className="font-serif text-6xl md:text-7xl text-yellow-200 mb-4 tracking-wider drop-shadow-lg">
          HYVÄÄ JOULUA ISKÄ!
        </h1>

        <p className="text-white text-xl mb-12 font-light drop-shadow-md">
          Syötä salasana päästäksesi verkkosivulle. Vinkki: (Kuka possu sanoo röh röh)
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Salasana..."
              className={`w-full bg-white/20 backdrop-blur-sm border-2 text-white px-6 py-4 rounded-lg focus:outline-none transition-all duration-300 text-lg placeholder-white/50 ${
                error ? 'border-red-400' : 'border-white/40 focus:border-white'
              }`}
            />
            <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50" size={24} />
          </div>

          {error && (
            <p className="text-red-200 font-semibold text-sm animate-pulse">
              Röh röh! Väärä salasana.
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-[1.02] text-lg shadow-lg hover:shadow-green-900/50"
          >
            AVAA VERKKOSIVUSTO
          </button>
        </form>

        <p className="text-white/60 text-sm mt-8 italic">
          ✨ Joulun henki vahtii sivua ✨
        </p>
      </div>
    </div>
  );
}
