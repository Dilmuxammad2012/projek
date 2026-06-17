import React from 'react';
import { Trophy, ChevronRight, TrendingUp } from 'lucide-react';
import { tournaments, topTeams } from '../data/matches';

const Sidebar = () => {
  return (
    <div className="sidebar-sticky space-y-6">
      {/* Tournaments */}
      <div className="glass-card rounded-xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-emerald-400" />
          <h3 className="font-semibold text-white">Чемпионаты</h3>
        </div>
        <div className="space-y-1">
          {tournaments.map((tournament) => (
            <div 
              key={tournament.id}
              className="flex items-center justify-between p-2.5 rounded-lg hover:bg-white/5 cursor-pointer transition-colors group"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{tournament.icon}</span>
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                  {tournament.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{tournament.matches} матчей</span>
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-emerald-400 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Teams */}
      <div className="glass-card rounded-xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          <h3 className="font-semibold text-white">Топ команд</h3>
        </div>
        <div className="space-y-2">
          {topTeams.map((team, index) => (
            <div 
              key={index}
              className="flex items-center justify-between p-2.5 rounded-lg hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  index < 3 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-gray-500'
                }`}>
                  {index + 1}
                </span>
                <div>
                  <span className="text-sm text-white block">{team.name}</span>
                  <span className="text-xs text-gray-500">{team.league}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-white">{team.points}</span>
                <div className="flex gap-0.5 mt-1">
                  {team.form.map((result, i) => (
                    <span 
                      key={i}
                      className={`w-4 h-4 rounded text-[8px] flex items-center justify-center font-bold ${
                        result === 'W' ? 'bg-emerald-500/20 text-emerald-400' :
                        result === 'D' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {result}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
