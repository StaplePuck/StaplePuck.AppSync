import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { seasonId } = ctx.arguments;
  const PK = `SEASON#${seasonId}`;

  return {
    operation: 'Query',
    query: {
        expression: 'GSI1PK = :pk',
        expressionValues: util.dynamodb.toMapValues({ ':pk': PK }),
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
