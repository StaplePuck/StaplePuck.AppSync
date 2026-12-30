import { Context, util } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { pkLeague } from "../utils";
import { Span } from "../types/generated";

/**
 * Query all spans for a league using PK = LEAGUE#id and SK begins_with SPAN#.
 */
export function request(ctx: Context) {
  const { leagueId } = ctx.args;

  if (!leagueId) {
    util.error("leagueId is required", "BadRequest");
  }

  return queryDynamo({
    ctx,
    pk: pkLeague(leagueId),
    skPrefix: "SPAN#",
    limitDefault: 50,
  });
}

export function response(ctx: Context): Span[] {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const { items } = safeResponse<Span>(ctx);

  return items;
}
