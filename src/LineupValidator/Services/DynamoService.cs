using Amazon.DynamoDBv2;
using Amazon.DynamoDBv2.Model;
using LineupValidator.Models;
using System;
using System.Collections.Generic;
using System.Text;
using System.Text.Json;

namespace LineupValidator.Services
{
    internal class DynamoService
    {
        private readonly IAmazonDynamoDB _ddb = new AmazonDynamoDBClient();

        public async Task<LeagueRules> GetLeagueRulesAsync(string leagueId)
        {
            var resp = await _ddb.GetItemAsync(new GetItemRequest
            {
                TableName = Environment.GetEnvironmentVariable("TABLE_NAME"),
                Key = new Dictionary<string, AttributeValue>
                {
                    ["PK"] = new AttributeValue($"LEAGUE#{leagueId}"),
                    ["SK"] = new AttributeValue($"LEAGUE#{leagueId}")
                }
            });


            return new LeagueRules
            {
                MaxPlayersPerTeam = int.Parse(resp.Item["maxPlayersPerTeam"].N),
                RequiredPositions = JsonSerializer.Deserialize(resp.Item["requiredPositions"].S, Serialization.LeagueJsonContext.Default.DictionaryInt32Int32)!
            };
        }

        public async Task<bool> IsDuplicateLineupAsync(string fantasyTeamId, string leagueId, List<LineupPlayer> players)
        {
            var pk = $"LEAGUE#{leagueId}";
            var sk = $"FANTASYTEAM#{fantasyTeamId}#LINEUPHASH";

            var hash = string.Join("|", players.OrderBy(p => p.PlayerId).Select(p => p.PlayerId));

            var resp = await _ddb.GetItemAsync(new GetItemRequest
            {
                TableName = Environment.GetEnvironmentVariable("TABLE_NAME"),
                Key = new Dictionary<string, AttributeValue>
                {
                    ["PK"] = new AttributeValue(pk),
                    ["SK"] = new AttributeValue(sk)
                }
            });

            if (!resp.Item.Any()) return false;

            return resp.Item["hash"].S == hash;
        }

        public async Task SaveLineupAsync(string fantasyTeamId, string leagueId, List<LineupPlayer> players)
        {
            var pk = $"LEAGUE#{leagueId}";
            var sk = $"FANTASYTEAM#{fantasyTeamId}#LINEUPHASH";

            var hash = string.Join("|", players.OrderBy(p => p.PlayerId).Select(p => p.PlayerId));

            await _ddb.PutItemAsync(new PutItemRequest
            {
                TableName = Environment.GetEnvironmentVariable("TABLE_NAME"),
                Item = new Dictionary<string, AttributeValue>
                {
                    ["PK"] = new AttributeValue(pk),
                    ["SK"] = new AttributeValue(sk),
                    ["hash"] = new AttributeValue(hash)
                }
            });
        }
    }
}
