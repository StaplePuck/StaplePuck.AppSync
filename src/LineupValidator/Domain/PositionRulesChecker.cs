using LineupValidator.Models;
using System;
using System.Collections.Generic;
using System.Text;

namespace LineupValidator.Domain
{
    internal class PositionRulesChecker
    {
        public static bool Validate(List<LineupPlayer> players, LeagueRules rules)
        {
            var grouped = players.GroupBy(p => p.PositionTypeId)
                                 .ToDictionary(g => g.Key, g => g.Count());

            foreach (var req in rules.RequiredPositions)
            {
                if (!grouped.TryGetValue(req.Key, out var count)) return false;
                if (count != req.Value) return false;
            }

            return true;
        }
    }
}
