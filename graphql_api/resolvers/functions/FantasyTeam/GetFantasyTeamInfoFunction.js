import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { id } = ctx.arguments;
  const PK = `FANTASYTEAM#${id}`;
  
  return {
    operation: 'GetItem',
    key: util.dynamodb.toMapValues({ PK, SK: PK }),
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  ctx.stash.fantasyTeam = ctx.result;
  ctx.stash.leagueId = ctx.result.league.id;

  return ctx.result;
}
