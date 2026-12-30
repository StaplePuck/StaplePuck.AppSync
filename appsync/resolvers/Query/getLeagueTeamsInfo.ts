import { Context, util } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { gsi2PKLeague } from "../utils";
import { FantasyTeam } from "../types/generated";

/**
 * Loads all fantasy teams for a league using GSI2.
 */
export function request(ctx: Context) {
  const { leagueId } = ctx.arguments;

  if (!leagueId) {
    util.error("leagueId is required", "BadRequest");
  }

  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: gsi2PKLeague(leagueId),
    skPrefix: "FANTASYTEAM#",
    limitDefault: 100,
  });
}

export function response(ctx: Context): FantasyTeam[] {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const { items } = safeResponse<FantasyTeam>(ctx);

  ctx.stash.leagueTeams = items;

  return items;
}
