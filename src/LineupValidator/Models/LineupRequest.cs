using System;
using System.Collections.Generic;
using System.Text;

namespace LineupValidator.Models
{
    public class LineupRequest
    {
        public string FantasyTeamId { get; set; } = default!;
        public string LeagueId { get; set; } = default!;
        public List<LineupPlayer> Players { get; set; } = new();
    }
}
