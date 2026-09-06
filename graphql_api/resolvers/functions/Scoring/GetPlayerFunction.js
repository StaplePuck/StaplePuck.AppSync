import { util } from '@aws-appsync/utils';

export function request(ctx) {
  let { seasonId, playerId } = ctx.arguments;
  
  const PK = `SEASON${seasonId}`;
  const SK = `PLAYER#${playerId}`;
  
  return {
    operation: 'GetItem',
    key: util.dynamodb.toMapValues({ PK, SK }),
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  ctx.stash.player = ctx.result;

  return ctx.result;
}
