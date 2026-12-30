// appsync/resolvers/Mutation/updatePlayerCalculatedScore.ts
function request(ctx) {
  const { playerId, leagueId } = ctx.arguments.input;
  const { TableName } = ctx.env;
  const PK = `LEAGUE#${leagueId}`;
  const SK = `PLAYER#${playerId}`;
  const {
    PK: _pk,
    SK: _sk,
    type: _type,
    GSI1PK: _gsi1PK,
    GSI1SK: _gsi1SK,
    ...playerInfo
  } = ctx.stash.player;
  const playerTeams = ctx.previous;
  const request2 = {
    operation: "BatchPutItem",
    tables: { [TableName]: [] }
  };
  request2.tables[TableName].push({
    PK,
    SK,
    leagueId,
    playerId,
    player: playerInfo,
    calculatedScore: ctx.arguments.input,
    numberOfSelectedByTeams: playerTeams.length,
    type: "LEAGUEPLAYER"
  });
  for (const p of playerTeams) {
    request2.tables[TableName].push({
      PK: p.PK,
      SK: p.SK,
      fantasyTeamId: p.fantasyTeamId,
      playerId,
      player: playerInfo,
      calculatedScore: ctx.arguments.input,
      type: p.type,
      GSI2PK: p.GSI2PK,
      GSI2SK: p.GSI2SK
    });
  }
  return request2;
}
function response(ctx) {
  const score = ctx.result.items[0];
  score.fantasyTeams = [];
  for (const item of ctx.result.items) {
    if (item.fantasyTeamId) {
      score.fantasyTeams.push(item.fantasyTeamId);
    }
  }
  return score;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vdXBkYXRlUGxheWVyQ2FsY3VsYXRlZFNjb3JlLnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQXlCTyxTQUFTLFFBQVEsS0FBc0I7QUFDNUMsUUFBTSxFQUFFLFVBQVUsU0FBUyxJQUFJLElBQUksVUFBVTtBQUM3QyxRQUFNLEVBQUUsVUFBVSxJQUFJLElBQUk7QUFFMUIsUUFBTSxLQUFLLFVBQVUsUUFBUTtBQUM3QixRQUFNLEtBQUssVUFBVSxRQUFRO0FBRTdCLFFBQU07QUFBQSxJQUNKLElBQUk7QUFBQSxJQUNKLElBQUk7QUFBQSxJQUNKLE1BQU07QUFBQSxJQUNOLFFBQVE7QUFBQSxJQUNSLFFBQVE7QUFBQSxJQUNSLEdBQUc7QUFBQSxFQUNMLElBQUksSUFBSSxNQUFNO0FBRWQsUUFBTSxjQUFjLElBQUk7QUFFeEIsUUFBTUEsV0FBVTtBQUFBLElBQ2QsV0FBVztBQUFBLElBQ1gsUUFBUSxFQUFFLENBQUMsU0FBUyxHQUFHLENBQUMsRUFBVztBQUFBLEVBQ3JDO0FBRUEsRUFBQUEsU0FBUSxPQUFPLFNBQVMsRUFBRSxLQUFLO0FBQUEsSUFDN0I7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBLFFBQVE7QUFBQSxJQUNSLGlCQUFpQixJQUFJLFVBQVU7QUFBQSxJQUMvQix5QkFBeUIsWUFBWTtBQUFBLElBQ3JDLE1BQU07QUFBQSxFQUNSLENBQUM7QUFFRCxhQUFXLEtBQUssYUFBYTtBQUMzQixJQUFBQSxTQUFRLE9BQU8sU0FBUyxFQUFFLEtBQUs7QUFBQSxNQUM3QixJQUFJLEVBQUU7QUFBQSxNQUNOLElBQUksRUFBRTtBQUFBLE1BQ04sZUFBZSxFQUFFO0FBQUEsTUFDakI7QUFBQSxNQUNBLFFBQVE7QUFBQSxNQUNSLGlCQUFpQixJQUFJLFVBQVU7QUFBQSxNQUMvQixNQUFNLEVBQUU7QUFBQSxNQUNSLFFBQVEsRUFBRTtBQUFBLE1BQ1YsUUFBUSxFQUFFO0FBQUEsSUFDWixDQUFDO0FBQUEsRUFDSDtBQUVBLFNBQU9BO0FBQ1Q7QUFFTyxTQUFTLFNBQVMsS0FBc0I7QUFDN0MsUUFBTSxRQUFRLElBQUksT0FBTyxNQUFNLENBQUM7QUFDaEMsUUFBTSxlQUFlLENBQUM7QUFFdEIsYUFBVyxRQUFRLElBQUksT0FBTyxPQUFPO0FBQ25DLFFBQUksS0FBSyxlQUFlO0FBQ3RCLFlBQU0sYUFBYSxLQUFLLEtBQUssYUFBYTtBQUFBLElBQzVDO0FBQUEsRUFDRjtBQUVBLFNBQU87QUFDVDsiLAogICJuYW1lcyI6IFsicmVxdWVzdCJdCn0K
