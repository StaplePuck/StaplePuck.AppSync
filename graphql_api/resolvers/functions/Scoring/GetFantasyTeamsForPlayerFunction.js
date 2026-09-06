import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { playerId, leagueId } = ctx.arguments;
  const PK = `LEAGUE#${leagueId}`;
  const SK = `PLAYER#${playerId}`;

  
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
  
  return ctx.result.items;
}
