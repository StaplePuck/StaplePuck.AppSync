import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { seasonId, gameDate } = ctx.arguments;
  const PK = `SEASON#${seasonId}`;
  const SK = `DATE#${gameDate}`;

  
  return {
    operation: 'Query',
    index: 'GSI2',
    query: {
        expression: 'GSI2PK = :pk and GSI2SK = :sk',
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
