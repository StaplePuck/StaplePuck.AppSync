import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { id, fantasyLeaguePlayers } = ctx.arguments;
  const { league, user, fantasyTeam } = ctx.stash;
  
  if (league.isLocked) {
    util.error('League is locked');
  }

  // check if not gm or commissioner
  if (league.isLocked && (fantasyTeam.gm.id != user.id && !league.commissioners.find(x => x.id === user.id))) {
    util.unauthorized();
  }

  return {
    operation: 'Invoke',
    payload: {
      league,
      fantasyTeam,
      newLineup: fantasyLeaguePlayers,
    }
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  return ctx.result;
}
