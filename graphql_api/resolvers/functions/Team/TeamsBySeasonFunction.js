import { buildPK } from "../utils.js";
import { queryDynamo, responseDynamo } from "../dynamo.js";

export function request(ctx) {
  return queryDynamo({
    ctx,
    pk: buildPK("SEASON", ctx.args.seasonId),
    skPrefix: "TEAM#",
    limitDefault: 50
  });
}

export function response(ctx) {
  return responseDynamo(ctx);
}
