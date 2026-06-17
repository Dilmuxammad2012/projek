import React from 'react';

const LiveMatchCard = ({ match }) => {
  return (
    <div className="glass-card rounded-xl p-4 border-red-500/20">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-500">{match.league}</span>
        <div className="flex items-center gap-1.5">
          <div className="live-indicator w-2 h-2" />
          <span className="text-xs font-bold text-red-400">{match.minute}'</span>
        </div>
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

        <div className="text-center px-4">
          <span className="text-2xl font-bold font-display text-white">{match.score}</span>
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

export default LiveMatchCard;
