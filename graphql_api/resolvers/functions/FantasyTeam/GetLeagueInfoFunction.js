import { util } from '@aws-appsync/utils';

export function request(ctx) {
  let { leagueId } = ctx.arguments;
  
  if (!leagueId) {
    leagueId = ctx.stash.leagueId;
  }
  const userPK = `USER#${ctx.identity.sub}`;
  const leaguePK = `LEAGUE#${leagueId}`;
  
  return {
    operation: 'TransactGetItems',
    transactItems: [
        {
            table: ctx.env.TableName,
            key: util.dynamodb.toMapValues({ PK: userPK, SK: userPK })
        }, {
            table: ctx.env.TableName,
            key: util.dynamodb.toMapValues({ PK: leaguePK, SK: leaguePK }) 
        }
    ]
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  ctx.stash.user = ctx.result.items[0];
  ctx.stash.league = ctx.result.items[1];

  return ctx.result.items;
}
