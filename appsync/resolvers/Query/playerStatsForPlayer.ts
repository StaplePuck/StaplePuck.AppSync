import { Context } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { buildGSI1PK } from "../utils";
import {
  PlayerStatsOnDate,
  PlayerStatsConnection
} from "../types/generated";

export function request(ctx: Context) {
  return queryDynamo({
    ctx,
    index: "GSI1",
    pk: buildGSI1PK("SEASON", ctx.args.seasonId),
    skPrefix: `PLAYER#${ctx.args.playerId}`,
    limitDefault: 200
  });
}

export function response(ctx: Context): PlayerStatsConnection {
  const { items, nextToken } = safeResponse<PlayerStatsOnDate>(ctx);

  ctx.stash.leagueTeams = items;

  return {
    items,
    nextToken
  };
}
