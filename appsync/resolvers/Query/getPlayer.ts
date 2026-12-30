import { Context } from "@aws-appsync/utils";
import { getItem, safeGetItem } from "../dynamo";
import { pkSeason, skPlayer } from "../utils";
import { Player } from "../types/generated";

export function request(ctx: Context) {
  return getItem({
    table: ctx.env.TableName,
    pk: pkSeason(ctx.arguments.seasonId),
    sk: skPlayer(ctx.arguments.playerId),
  });
}

export function response(ctx: Context): Player {
  const player = safeGetItem<Player>(ctx);
  ctx.stash.player = player;
  return player;
}