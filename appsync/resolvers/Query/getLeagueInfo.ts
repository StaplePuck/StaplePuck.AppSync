import { Context, util } from "@aws-appsync/utils";
import { getItem, safeGetItem } from "../dynamo";
import { pkUser, skUser, pkLeague, skLeague } from "../utils";
import { User, League } from "../types/generated";
import { getUserId } from "../userUtil";

/**
 * Loads both the authenticated user and the league into ctx.stash.
 */
export function request(ctx: Context) {
  let { leagueId } = ctx.arguments;

  // Allow leagueId to be passed from earlier pipeline steps
  if (!leagueId) {
    leagueId = ctx.stash.leagueId;
  }

  if (!leagueId) {
    util.error("leagueId is required", "BadRequest");
  }

  const userId = getUserId(ctx.identity);
  if (!userId) {
    util.error("Authentication required", "Unauthorized");
  }

  const userPK = pkUser(userId);
  const userSK = skUser(userId);

  const leaguePK = pkLeague(leagueId);
  const leagueSK = skLeague(leagueId);

  const table = ctx.env.TableName;

  return {
    operation: "TransactGetItems",
    transactItems: [
      getItem({ table, pk: userPK, sk: userSK }),
      getItem({ table, pk: leaguePK, sk: leagueSK })
    ]
  };
}

export function response(ctx: Context): Array<User | League> {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const items = ctx.result.items;

  if (!items || items.length < 2) {
    util.error("Missing user or league record", "InternalError");
  }

  const user = items[0] as User;
  const league = items[1] as League;

  ctx.stash.user = user;
  ctx.stash.league = league;

  return items;
}
