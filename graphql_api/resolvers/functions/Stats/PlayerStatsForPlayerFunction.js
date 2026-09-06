import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { seasonId, playerId } = ctx.arguments;
  const PK = `SEASON#${seasonId}`;
  const SK = `PLAYER#${playerId}`;

  
  return {
    operation: 'Query',
    index: 'GSI1',
    query: {
        expression: 'GSI1PK = :pk and GSI1SK = :sk',
        expressionValues: util.dynamodb.toMapValues({ ':pk': PK, ':sk': SK }),
    },
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  ctx.stash.leagueTeams = ctx.result.items;
  
  return ctx.result.items;
}
