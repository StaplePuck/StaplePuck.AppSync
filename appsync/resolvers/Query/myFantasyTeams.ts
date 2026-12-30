import { Context, util } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { gsi1PKUser } from "../utils";
import { FantasyTeam } from "../types/generated";
import { getUserId } from "../userUtil";

/**
 * Query all fantasy teams for the authenticated user.
 */
export function request(ctx: Context) {
  const userId = getUserId(ctx.identity);

  if (userId === null) {
    util.error("Authentication required", "Unauthorized");
  }

  return queryDynamo({
    ctx,
    index: "GSI1",
    pk: gsi1PKUser(userId),
    skPrefix: "FANTASYTEAM#",
    limitDefault: 100,
  });
}

export function response(ctx: Context): { items: FantasyTeam[]; nextToken: string | null } {
  return safeResponse<FantasyTeam>(ctx);
}
