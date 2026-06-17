import React, { useState } from 'react';
import { Filter, Calendar, Trophy } from 'lucide-react';
import MatchCard from '../components/MatchCard';
import LiveMatchCard from '../components/LiveMatchCard';
import { upcomingMatches, liveMatches } from '../data/matches';

const leagues = ['Все', 'АПЛ', 'Ла Лига', 'Серия А', 'Бундеслига', 'Лига 1', 'Лига Чемпионов', 'Лига Европы'];

const FootballPage = () => {
  const [activeLeague, setActiveLeague] = useState('Все');

  const filteredMatches = activeLeague === 'Все' 
    ? upcomingMatches 
    : upcomingMatches.filter(m => m.league.includes(activeLeague));

  const filteredLive = activeLeague === 'Все'
    ? liveMatches
    : liveMatches.filter(m => m.league.includes(activeLeague));

  return (
    <div className="page-transition">
      <div className="flex items-center gap-3 mb-6">
        <Trophy className="w-8 h-8 text-emerald-400" />
        <div>
          <h1 className="text-2xl font-bold font-display text-white">Футбол</h1>
          <p className="text-sm text-gray-500">Все матчи и турниры</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
        {leagues.map(league => (
          <button
            key={league}
            onClick={() => setActiveLeague(league)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeLeague === league
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-transparent'
            }`}
          >
            {league}
          </button>
        ))}
      </div>

      {filteredLive.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-bold font-display text-white mb-4 flex items-center gap-2">
            <span className="live-indicator w-2 h-2" />
            Live
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLive.map(match => (
              <LiveMatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-lg font-bold font-display text-white mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-400" />
          Предстоящие матчи
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMatches.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FootballPage;
