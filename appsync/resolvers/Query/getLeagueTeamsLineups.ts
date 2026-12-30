import { Context, util } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { gsi2PKLeague } from "../utils";
import { PlayerScore } from "../types/generated";

/**
 * Loads all player scores for a league using GSI2.
 */
export function request(ctx: Context) {
  const { league } = ctx.stash;

  if (!league || !league.id) {
    util.error("league not found in stash", "InternalError");
  }

  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: gsi2PKLeague(league.id),
    skPrefix: "PLAYERSCORE#",
    limitDefault: 200,
  });
}

export function response(ctx: Context): PlayerScore[] {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const { items } = safeResponse<PlayerScore>(ctx);

  ctx.stash.leagueTeams = items;

  return items;
}
