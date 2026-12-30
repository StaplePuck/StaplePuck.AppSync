import { Context, util } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { gsi2PKLeague } from "../utils";
import { Player } from "../types/generated";

/**
 * Query all players for a league using GSI2.
 * (Future enhancement: filter by position/team.)
 */
export function request(ctx: Context) {
  const { leagueId } = ctx.args;

  if (!leagueId) {
    util.error("leagueId is required", "BadRequest");
  }

  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: gsi2PKLeague(leagueId),
    skPrefix: "PLAYER#",
    limitDefault: 200,
  });
}

export function response(ctx: Context): { items: Player[]; nextToken: string | null } {
  return safeResponse<Player>(ctx);
}
