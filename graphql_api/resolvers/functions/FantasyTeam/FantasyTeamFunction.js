import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { id } = ctx.arguments;
  const type = 'FANTASYTEAM';
  const PK = `${type}#${id}`; 
  
  return {
    operation: 'Query',
    query: {
      expression: 'PK = :pk',
      expressionValues: util.dynamodb.toMapValues({ ':pk': PK }),
    },
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  let team = {};
  const fantasyTeamPlayers = [];

  for (let item of ctx.result.items) {
    if (item.type === 'FANTASYTEAM') {
      team = item;
    } else if (item.type === 'FANTASYTEAMPLAYER') {
      fantasyTeamPlayers.push(item);
    }
  }

  const { league, user } = ctx.stash;
  if (league.isLocked && (team.gm.id != user.id && !league.commissioners.find(x => x.id === user.id))) {
    util.unauthorized();
  }

  return {
    ...team,
    fantasyTeamPlayers,
  };
}
