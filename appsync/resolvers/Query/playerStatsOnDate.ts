import { Context } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { buildGSI2PK } from "../utils";
import { PlayerStats } from "../types/generated";

export function request(ctx: Context) {
  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: buildGSI2PK("SEASON", ctx.args.seasonId),
    skPrefix: `#DATE#${ctx.args.gameDate}`,
    limitDefault: 500,
  });
}

export function response(ctx: Context): PlayerStats[] {
  const { items } = safeResponse<PlayerStats>(ctx);
  ctx.stash.leagueTeams = items;
  return items;
}