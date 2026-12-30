import { Context, util } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { pkSeason } from "../utils";
import { PlayerStatsConnection } from "../types/generated";

/**
 * Query all player stats for a season using PK = SEASON#id and SK begins_with PLAYER#.
 */
export function request(ctx: Context) {
  const { seasonId } = ctx.args;

  if (!seasonId) {
    util.error("seasonId is required", "BadRequest");
  }

  return queryDynamo({
    ctx,
    pk: pkSeason(seasonId),
    skPrefix: "PLAYER#",
    limitDefault: 200,
  });
}

export function response(ctx: Context): PlayerStatsConnection[] {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const { items } = safeResponse<PlayerStatsConnection>(ctx);

  // Preserve original behavior
  ctx.stash.leagueTeams = items;

  return items;
}
