import { util } from '@aws-appsync/utils';

export function request(ctx) {  
  const { playerId, leagueId } = ctx.arguments.input;
  const { TableName } = ctx.env;
  const PK = `LEAGUE#${leagueId}`;
  const SK = `PLAYER#${playerId}`;
  
  const { PK: _pk, SK: _sk, type: _type, GSI1PK: _gsi1PK, GSI1SK: _gsi1SK, ...playerInfo } = ctx.stash.player;
  const playerTeams = ctx.previous;

  const request = {
    operation: "BatchPutItem",
    tables: {},
  };

  request.tables[TableName] = [];
  request.tables[TableName].push(util.dynamodb.toMapValues({
    PK,
    SK,
    leagueId,
    playerId,
    player: playerInfo,
    calculatedScore: ctx.arguments.input,
    numberOfSelectedByTeams: playerTeams.length,
    type: 'LEAGUEPLAYER'
  }));

  for (let player of playerTeams) {
    request.tables[TableName].push(util.dynamodb.toMapValues({
      PK: player.PK,
      SK: player.SK,
      fantasyTeamId: player.fantasyTeamId,
      playerId,
      player: playerInfo,
      calculatedScore: ctx.arguments.input,
      type: player.type,
      GSI2PK: player.GSI2PK,
      GSI2SK: player.GSI2SK,
    }));
  }

  return request;
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  const score = ctx.result.items[0];
  score.fantasyTeams = [];

  for (let pScore of ctx.result.items) {
    if (pScore.fantasyTeamId) {
      score.fantasyTeams.push(pScore.fantasyTeamId);
    }
  }

  return score;
}
