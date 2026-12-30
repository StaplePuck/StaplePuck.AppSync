import { Context, util } from "@aws-appsync/utils";
import { MutationUpdateFantasyTeamLineupArgs } from "../types/generated";
import { getUserId } from "../userUtil";

export function request(ctx: Context<MutationUpdateFantasyTeamLineupArgs>) {
  const { id, fantasyLeaguePlayers } = ctx.args.input;

  if (!id || !Array.isArray(fantasyLeaguePlayers) || fantasyLeaguePlayers.length === 0) {
    util.error("id and non-empty fantasyLeaguePlayers are required", "ValidationError");
  }

  const userId = getUserId(ctx.identity);
  if (!userId) {
    util.error("Authentication required", "Unauthorized");
  }

  return {
    operation: "Invoke",
    payload: {
      fantasyTeamId: id,
      lineup: fantasyLeaguePlayers,
      userId
    }
  };
}

export function response(ctx: Context) {
  return ctx.result;
}
