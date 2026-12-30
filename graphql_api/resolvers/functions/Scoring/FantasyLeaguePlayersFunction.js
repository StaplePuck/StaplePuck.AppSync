import { buildGSI2PK } from "../utils.js";
import { queryDynamo, responseDynamo } from "../dynamo.js";

export function request(ctx) {
  // filter by positon/taem./probably a different query?
  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: buildGSI2PK("LEAGUE", ctx.args.leagueId),
    skPrefix: "PLAYER#",
    limitDefault: 200
  });
}

export function response(ctx) {
  return responseDynamo(ctx);
}
