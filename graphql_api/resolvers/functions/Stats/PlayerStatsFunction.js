import { buildPK } from "../utils.js";
import { queryDynamo, responseDynamo } from "../dynamo.js";

export function request(ctx) {
  return queryDynamo({
    ctx,
    pk: buildPK("SEASON", ctx.args.seasonId),
    skPrefix: "PLAYER#",
    limitDefault: 200
  });
}

export function response(ctx) {
  ctx.stash.leagueTeams = ctx.result.items;
  return responseDynamo(ctx);
}
