import { Context, util } from "@aws-appsync/utils";

interface PipelineContext<TArgs = any, TResult = any> extends Context<TArgs> {
  previous?: TResult;
}

interface DynamoPlayerRecord {
  PK: string;
  SK: string;
  type: string;
  GSI1PK?: string;
  GSI1SK?: string;
  [key: string]: any;
}

interface FantasyTeamScoreRecord {
  PK: string;
  SK: string;
  fantasyTeamId: string;
  type: string;
  GSI2PK: string;
  GSI2SK: string;
  [key: string]: any;
}

export function request(ctx: PipelineContext) {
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
  } = ctx.stash.player as DynamoPlayerRecord;

  const playerTeams = ctx.previous as FantasyTeamScoreRecord[];

  const request = {
    operation: "BatchPutItem",
    tables: { [TableName]: [] as any[] }
  };

  request.tables[TableName].push({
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
    request.tables[TableName].push({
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

  return request;
}

export function response(ctx: PipelineContext) {
  const score = ctx.result.items[0];
  score.fantasyTeams = [];

  for (const item of ctx.result.items) {
    if (item.fantasyTeamId) {
      score.fantasyTeams.push(item.fantasyTeamId);
    }
  }

  return score;
}
