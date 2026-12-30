import { Context, util } from "@aws-appsync/utils";
import { queryDynamo, safeResponse } from "../dynamo";
import { gsi2PKLeague } from "../utils";
import { FantasyTeam, FantasyTeamConnection } from "../types/generated";

/**
 * Query all fantasy teams for a league using GSI2.
 */
export function request(ctx: Context) {
  const { leagueId } = ctx.args;

  if (!leagueId) {
    util.error("leagueId is required", "BadRequest");
  }

  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: gsi2PKLeague(leagueId),
    skPrefix: "FANTASYTEAM#",
    limitDefault: 100,
  });
}

export function response(ctx: Context): FantasyTeamConnection {
  return safeResponse<FantasyTeam>(ctx);
}
