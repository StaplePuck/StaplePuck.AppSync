import { buildPK } from "../utils.js";
import { queryDynamo, responseDynamo } from "../dynamo.js";

export function request(ctx) {
  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: buildGSI2PK("SEASON", ctx.args.seasonId),
    skPrefix: `#DATE#${ctx.args.gameDate}`,
    limitDefault: 500
  });
}

export function response(ctx) {
  ctx.stash.leagueTeams = ctx.result.items;
  
  return responseDynamo(ctx);
}
