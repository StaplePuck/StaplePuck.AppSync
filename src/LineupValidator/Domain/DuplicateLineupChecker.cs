using System;
using System.Collections.Generic;
using System.Text;

namespace LineupValidator.Domain
{
    internal class DuplicateLineupChecker
    {
        public static string ComputeHash(List<string> playerIds)
        {
            return string.Join("|", playerIds.OrderBy(id => id));
        }
    }
}
