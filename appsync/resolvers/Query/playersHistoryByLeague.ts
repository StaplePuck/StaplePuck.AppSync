import { Context, util } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { pkLeague } from "../utils";
import { PlayerHistory } from "../types/generated";

/**
 * Query all player history records for a league using PK = LEAGUE#id
 * and SK begins_with #PHISTORY#.
 */
export function request(ctx: Context) {
  const { leagueId } = ctx.args;

  if (!leagueId) {
    util.error("leagueId is required", "BadRequest");
  }

  return queryDynamo({
    ctx,
    pk: pkLeague(leagueId),
    skPrefix: "#PHISTORY#",
    limitDefault: 200,
  });
}

export function response(ctx: Context): PlayerHistory[] {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const { items } = safeResponse<PlayerHistory>(ctx);

  return items;
}
