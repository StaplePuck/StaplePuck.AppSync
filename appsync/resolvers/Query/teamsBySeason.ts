import { Context, util } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { pkSeason } from "../utils";
import { Team } from "../types/generated";

/**
 * Query all teams for a season using PK = SEASON#id and SK begins_with TEAM#.
 */
export function request(ctx: Context) {
  const { seasonId } = ctx.args;

  if (!seasonId) {
    util.error("seasonId is required", "BadRequest");
  }

  return queryDynamo({
    ctx,
    pk: pkSeason(seasonId),
    skPrefix: "TEAM#",
    limitDefault: 50,
  });
}

export function response(ctx: Context): Team[] {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const { items } = safeResponse<Team>(ctx);

  return items;
}
