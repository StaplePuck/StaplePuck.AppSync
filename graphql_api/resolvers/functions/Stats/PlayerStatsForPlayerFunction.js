import { buildGSI1PK } from "../utils.js";
import { queryDynamo, responseDynamo } from "../dynamo.js";

export function request(ctx) {
  return queryDynamo({
    ctx,
    index: "GSI1",
    pk: buildGSI1PK("SEASON", ctx.args.seasonId),
    skPrefix: `PLAYER#${ctx.args.playerId}`,
    limitDefault: 200
  });
}

export function response(ctx) {
  ctx.stash.leagueTeams = ctx.result.items;
  
  return responseDynamo(ctx);
}
