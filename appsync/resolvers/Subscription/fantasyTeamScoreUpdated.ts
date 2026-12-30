import { util, Context } from "@aws-appsync/utils";
import { FantasyTeam } from "../types/generated";

export function request(ctx: Context) {
  const { fantasyTeamId, leagueId } = ctx.args;

  return {
    operation: "Invoke",
    payload: {
      fantasyTeamId,
      leagueId
    }
  };
}

export function response(ctx: Context): FantasyTeam {
  try {
    const event = ctx.result;

    if (!event) {
      util.error("Missing subscription event payload", "SubscriptionError");
    }

    // Optional filtering: only push events for the correct team + league
    const { fantasyTeamId, leagueId } = ctx.args;

    if (event.id !== fantasyTeamId) {
      util.error("FantasyTeamId mismatch in subscription event", "SubscriptionFilterError");
    }

    if (event.league?.id && event.league.id !== leagueId) {
      util.error("LeagueId mismatch in subscription event", "SubscriptionFilterError");
    }

    return event as FantasyTeam;
  } catch (err: any) {
    util.error(
      err.message ?? "FantasyTeamScoreUpdatedResponseError",
      err.errorType ?? "InternalError"
    );
  }
}
