import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { leagueId } = ctx.arguments;
  const PK = `LEAGUE#${leagueId}`;

  
  return {
    operation: 'Query',
    index: 'GSI2',
    query: {
        expression: 'GSI2PK = :pk and begins_with(GSI2SK, :type)',
        expressionValues: util.dynamodb.toMapValues({ ':pk': PK, ':type': 'FANTASYTEAM#' }),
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
