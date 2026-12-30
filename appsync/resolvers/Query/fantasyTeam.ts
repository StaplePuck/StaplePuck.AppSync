import { Context, util } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { pkFantasyTeam } from "../utils";
import { FantasyTeam, FantasyTeamPlayer, League, User } from "../types/generated";

interface Commissioner {
  id: string;
  name: string;
}

/**
 * Loads a fantasy team and its players by PK = FANTASYTEAM#id.
 */
export function request(ctx: Context) {
  const { id } = ctx.arguments;

  if (!id) {
    util.error("id is required", "BadRequest");
  }

  return queryDynamo({
    ctx,
    pk: pkFantasyTeam(id),
    limitDefault: 100
  });
}

export function response(
  ctx: Context
): FantasyTeam & { fantasyTeamPlayers: FantasyTeamPlayer[] } {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const { items } = safeResponse<any>(ctx);

  let team: FantasyTeam | null = null;
  const fantasyTeamPlayers: FantasyTeamPlayer[] = [];

  for (const item of items) {
    if (item.type === "FANTASYTEAM") {
      team = item as FantasyTeam;
    } else if (item.type === "FANTASYTEAMPLAYER") {
      fantasyTeamPlayers.push(item as FantasyTeamPlayer);
    }
  }

  if (!team) {
    util.error("Fantasy team not found", "NotFound");
  }

  const league = ctx.stash.league as League;
  const user = ctx.stash.user as User;

  const commissioners = league.commissioners as Commissioner[];

  const isGM = team.gm.id === user.id;
  const isCommissioner = commissioners.some(c => c.id === user.id);

  if (league.isLocked && !isGM && !isCommissioner) {
    util.unauthorized();
  }

  return {
    ...team,
    fantasyTeamPlayers
  };
}
