using LineupValidator.Models;
using System;
using System.Collections.Generic;
using System.Text;

namespace LineupValidator.Domain
{
    internal class EligibilityChecker
    {
        public static bool Validate(List<LineupPlayer> players)
        {
            return players.All(p =>
                !string.IsNullOrWhiteSpace(p.PlayerId) &&
                !string.IsNullOrWhiteSpace(p.TeamId) &&
                p.PositionTypeId > 0
            );
        }
    }
}
