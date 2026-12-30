import { buildPK } from "../utils.js";
import { queryDynamo, responseDynamo } from "../dynamo.js";

export function request(ctx) {
  return queryDynamo({
    ctx,
    pk: buildPK("LEAGUE", ctx.args.leagueId),
    skPrefix: "SPAN#",
    limitDefault: 50
  });
}

export function response(ctx) {
  return responseDynamo(ctx);
}
