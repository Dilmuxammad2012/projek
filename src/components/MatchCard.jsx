import React from 'react';
import { useCountdown } from '../hooks/useCountdown';
import { Bell } from 'lucide-react';

const MatchCard = ({ match, featured = false }) => {
  const countdown = useCountdown(
    match.countdown.hours,
    match.countdown.minutes,
    match.countdown.seconds
  );

  if (featured) {
    return (
      <div className="glass-card rounded-2xl p-6 shine-effect match-card-featured">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
            {match.league}
          </span>
          <button className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
            <Bell className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center gap-2">
            <div 
              className="team-flag w-16 h-16 text-2xl"
              style={{ background: match.homeColor }}
            >
              {match.homeFlag}
            </div>
            <span className="text-sm font-semibold text-white">{match.homeTeam}</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full">
              {match.date}
            </span>
            <div className="flex items-center gap-1 countdown-digit text-3xl font-bold text-white">
              <span>{countdown.hours}</span>
              <span className="text-emerald-400">:</span>
              <span>{countdown.minutes}</span>
              <span className="text-emerald-400">:</span>
              <span>{countdown.seconds}</span>
            </div>
            <span className="text-xs text-gray-500">{match.time}</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div 
              className="team-flag w-16 h-16 text-2xl"
              style={{ background: match.awayColor }}
            >
              {match.awayFlag}
            </div>
            <span className="text-sm font-semibold text-white">{match.awayTeam}</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 mt-4 pt-4 border-t border-white/5">
          <button className="odds-btn px-4 py-2 rounded-lg text-sm font-semibold text-emerald-400">
            П1 {match.odds.home}
          </button>
          <button className="odds-btn px-4 py-2 rounded-lg text-sm font-semibold text-gray-400">
            X {match.odds.draw}
          </button>
          <button className="odds-btn px-4 py-2 rounded-lg text-sm font-semibold text-emerald-400">
            П2 {match.odds.away}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-xl p-4 shine-effect">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-500">{match.league}</span>
        <span className="text-xs text-emerald-400 countdown-digit">
          {countdown.hours}:{countdown.minutes}:{countdown.seconds}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            className="team-flag w-10 h-10 text-sm"
            style={{ background: match.homeColor }}
          >
            {match.homeFlag}
          </div>
          <span className="text-sm font-medium text-white">{match.homeTeam}</span>
        </div>

        <div className="text-center">
          <span className="text-xs text-gray-500">{match.time}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-white">{match.awayTeam}</span>
          <div 
            className="team-flag w-10 h-10 text-sm"
            style={{ background: match.awayColor }}
          >
            {match.awayFlag}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 mt-3 pt-3 border-t border-white/5">
        <button className="odds-btn px-3 py-1.5 rounded text-xs font-medium text-emerald-400">
          {match.odds.home}
        </button>
        <button className="odds-btn px-3 py-1.5 rounded text-xs font-medium text-gray-400">
          {match.odds.draw}
        </button>
        <button className="odds-btn px-3 py-1.5 rounded text-xs font-medium text-emerald-400">
          {match.odds.away}
        </button>
      </div>
    </div>
  );
};

export default MatchCard;
