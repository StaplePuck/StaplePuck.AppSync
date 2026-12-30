using System;
using System.Collections.Generic;
using System.Text;

namespace LineupValidator.Models
{
    public class LeagueRules
    {
        public int MaxPlayersPerTeam { get; set; }
        public Dictionary<int, int> RequiredPositions { get; set; } = new();
    }
}
