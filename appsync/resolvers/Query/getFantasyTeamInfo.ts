import { Context, util } from "@aws-appsync/utils";
import { getItem, safeGetItem } from "../dynamo";
import { pkFantasyTeam, skFantasyTeam } from "../utils";
import { FantasyTeam } from "../types/generated";

/**
 * Loads a single fantasy team by ID and stashes it for downstream pipeline steps.
 */
export function request(ctx: Context) {
  const { id } = ctx.arguments;

  if (!id) {
    util.error("id is required", "BadRequest");
  }

  const PK = pkFantasyTeam(id);
  const SK = skFantasyTeam(id);

  return getItem({
    table: ctx.env.TableName,
    pk: PK,
    sk: SK,
  });
}

export function response(ctx: Context): FantasyTeam {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const fantasyTeam = safeGetItem<FantasyTeam>(ctx);

  if (!fantasyTeam) {
    util.error("Fantasy team not found", "NotFound");
  }

  // Stash for downstream pipeline steps
  ctx.stash.fantasyTeam = fantasyTeam;
  ctx.stash.leagueId = fantasyTeam.league.id;

  return fantasyTeam;
}
