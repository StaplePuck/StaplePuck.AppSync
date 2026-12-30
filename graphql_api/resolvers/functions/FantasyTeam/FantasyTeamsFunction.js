import { buildGSI2PK  } from "../utils.js";
import { queryDynamo, responseDynamo } from "../dynamo.js";

export function request(ctx) {
  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: buildGSI2PK("LEAGUE", ctx.args.leagueId),
    skPrefix: "FANTASYTEAM#",
    limitDefault: 100
  });
}

export function response(ctx) {
  return responseDynamo(ctx);
}
