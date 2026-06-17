import React from 'react';
import { useCountdown } from '../hooks/useCountdown';
import { Trophy, Calendar, ArrowRight, MapPin } from 'lucide-react';

const HeroBanner = () => {
  const countdown = useCountdown(6, 59, 52);

  return (
    <div className="glass-card rounded-2xl p-6 md:p-8 match-card-featured overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-500/5 rounded-full blur-3xl" />

      <div className="relative grid md:grid-cols-2 gap-6 items-center">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-emerald-400" />
            <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">
              FIFA World Cup 26 • Главное событие года
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold font-display text-white mb-2">
            WE ARE <span className="gradient-text">2026</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-bold font-display text-gray-400 mb-4">
            ЧЕМПИОНАТ МИРА 2026
          </h2>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1.5">
              <span className="text-lg">🇺🇸</span>
              <span className="text-sm text-gray-400">США</span>
            </div>
            <span className="text-gray-600">•</span>
            <div className="flex items-center gap-1.5">
              <span className="text-lg">🇨🇦</span>
              <span className="text-sm text-gray-400">Канада</span>
            </div>
            <span className="text-gray-600">•</span>
            <div className="flex items-center gap-1.5">
              <span className="text-lg">🇲🇽</span>
              <span className="text-sm text-gray-400">Мексика</span>
            </div>
          </div>

          <button className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold text-white flex items-center gap-2">
            Все матчи турнира
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="team-flag w-12 h-12 text-xl" style={{ background: '#0055A4' }}>
                🇫🇷
              </div>
              <div>
                <span className="text-sm font-semibold text-white block">Франция</span>
                <span className="text-xs text-gray-500">Группа A</span>
              </div>
            </div>

            <div className="text-center">
              <span className="text-2xl font-bold font-display text-emerald-400">22:00</span>
              <span className="text-xs text-gray-500 block">Ближайший матч</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-sm font-semibold text-white block">Сенегал</span>
                <span className="text-xs text-gray-500">Группа A</span>
              </div>
              <div className="team-flag w-12 h-12 text-xl" style={{ background: '#00853F' }}>
                🇸🇳
              </div>
            </div>
          </div>

          <div className="text-center mb-4">
            <div className="countdown-digit text-4xl font-bold text-white flex items-center justify-center gap-2">
              <span>{countdown.hours}</span>
              <span className="text-emerald-400">:</span>
              <span>{countdown.minutes}</span>
              <span className="text-emerald-400">:</span>
              <span>{countdown.seconds}</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <Calendar className="w-3 h-3" />
            16 июня 2026
            <MapPin className="w-3 h-3 ml-2" />
            Вашингтон
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
