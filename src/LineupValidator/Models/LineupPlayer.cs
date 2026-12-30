using System;
using System.Collections.Generic;
using System.Text;

namespace LineupValidator.Models
{
    public class LineupPlayer
    {
        public string PlayerId { get; set; } = default!;
        public string TeamId { get; set; } = default!;
        public int PositionTypeId { get; set; }
    }
}
