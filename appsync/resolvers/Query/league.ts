import { Context, util } from "@aws-appsync/utils";
import { getItem, safeGetItem } from "../dynamo";
import { pkLeague, skLeague } from "../utils";
import { League } from "../types/generated";

/**
 * Fetch a league by leagueId.
 */
export function request(ctx: Context) {
  const { leagueId } = ctx.args;

  if (!leagueId) {
    util.error("leagueId is required", "BadRequest");
  }

  const PK = pkLeague(leagueId);
  const SK = skLeague(leagueId);

  return getItem({
    table: ctx.env.TableName,
    pk: PK,
    sk: SK,
  });
}

export function response(ctx: Context): League {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const league = safeGetItem<League>(ctx);

  if (!league) {
    util.error("League not found", "NotFound");
  }

  return league;
}
