import { Context } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { buildGSI2PK } from "../utils";
import { FantasyTeam } from "../types/generated";

export function request(ctx: Context) {
  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: buildGSI2PK("LEAGUE", ctx.args.leagueId),
    skPrefix: `PLAYER#${ctx.args.playerId}`,
    limitDefault: 200,
  });
}

export function response(ctx: Context): FantasyTeam[] {
  const { items } = safeResponse<FantasyTeam>(ctx);
  return items;
}