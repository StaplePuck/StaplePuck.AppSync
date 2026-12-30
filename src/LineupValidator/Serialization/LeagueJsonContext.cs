using LineupValidator.Models;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace LineupValidator.Serialization;

[JsonSerializable(typeof(Dictionary<int, int>))]
[JsonSerializable(typeof(LeagueRules))]
[JsonSerializable(typeof(LineupPlayer))]
[JsonSerializable(typeof(List<LineupPlayer>))]
[JsonSerializable(typeof(LineupRequest))]
public partial class LeagueJsonContext : JsonSerializerContext
{
}
