import { Context } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { Player, PlayerConnection } from "../types/generated";
import { pkSeason } from "../utils";

/**
 * Query all players for a season using PK = SEASON#id and SK begins_with PLAYER#.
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

export function response(ctx: Context): PlayerConnection {
  const { items, nextToken } = safeResponse<Player>(ctx);

  return {
    items,
    nextToken
  };
}
