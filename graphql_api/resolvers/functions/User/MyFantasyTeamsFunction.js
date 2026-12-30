import { buildGSI1PK  } from "../utils.js";
import { queryDynamo, responseDynamo } from "../dynamo.js";

export function request(ctx) {
  const userId = ctx.identity.sub;

  return queryDynamo({
    ctx,
    index: "GSI1",
    pk: buildGSI1PK("USER", userId),
    skPrefix: "FANTASYTEAM#",
    limitDefault: 100
  });
}

export function response(ctx) {
  return responseDynamo(ctx);
}
