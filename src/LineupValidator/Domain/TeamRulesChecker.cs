using LineupValidator.Models;
using System;
using System.Collections.Generic;
using System.Text;

namespace LineupValidator.Domain
{
    internal class TeamRulesChecker
    {
        public static bool Validate(List<LineupPlayer> players, LeagueRules rules)
        {
            var grouped = players.GroupBy(p => p.TeamId)
                                 .ToDictionary(g => g.Key, g => g.Count());

            return grouped.Values.All(count => count <= rules.MaxPlayersPerTeam);
        }
    }
}
