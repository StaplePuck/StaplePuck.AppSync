import { Context, util } from "@aws-appsync/utils";
import {
  PlayerCalculatedScoreUpdate,
} from "../types/generated";

/**
 * Combined subscription resolver for:
 * playerCalculatedScoreUpdated(playerId: ID!, leagueId: ID!)
 *
 * This file handles both filtering and returning the event payload.
 */
export function request(ctx: Context) {
  // Subscriptions typically do not need a request mapping.
  // Returning null tells AppSync to proceed directly to the response resolver.
  return null;
}

export function response(ctx: Context): PlayerCalculatedScoreUpdate {
  try {
    const event = ctx.result;

    if (!event) {
      util.error("Missing subscription event payload", "SubscriptionError");
    }

    const { playerId, leagueId } = ctx.args;

    // Validate playerId
    if (event.playerId !== playerId) {
      util.error(
        `Subscription event playerId mismatch: expected ${playerId}, got ${event.playerId}`,
        "SubscriptionFilterError"
      );
    }

    // Validate leagueId
    if (event.leagueId !== leagueId) {
      util.error(
        `Subscription event leagueId mismatch: expected ${leagueId}, got ${event.leagueId}`,
        "SubscriptionFilterError"
      );
    }

    // Ensure fantasyTeams exists (mutation may not include it)
    if (!event.fantasyTeams) {
      event.fantasyTeams = [];
    }

    return event as PlayerCalculatedScoreUpdate;
  } catch (err: any) {
    util.error(
      err.message ?? "PlayerCalculatedScoreUpdatedResponseError",
      err.errorType ?? "InternalError"
    );
  }
}
