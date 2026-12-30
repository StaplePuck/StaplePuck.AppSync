// appsync/resolvers/Subscription/playerCalculatedScoreUpdated.ts
import { util } from "@aws-appsync/utils";
function request(ctx) {
  return null;
}
function response(ctx) {
  try {
    const event = ctx.result;
    if (!event) {
      util.error("Missing subscription event payload", "SubscriptionError");
    }
    const { playerId, leagueId } = ctx.args;
    if (event.playerId !== playerId) {
      util.error(
        `Subscription event playerId mismatch: expected ${playerId}, got ${event.playerId}`,
        "SubscriptionFilterError"
      );
    }
    if (event.leagueId !== leagueId) {
      util.error(
        `Subscription event leagueId mismatch: expected ${leagueId}, got ${event.leagueId}`,
        "SubscriptionFilterError"
      );
    }
    if (!event.fantasyTeams) {
      event.fantasyTeams = [];
    }
    return event;
  } catch (err) {
    util.error(
      err.message ?? "PlayerCalculatedScoreUpdatedResponseError",
      err.errorType ?? "InternalError"
    );
  }
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvU3Vic2NyaXB0aW9uL3BsYXllckNhbGN1bGF0ZWRTY29yZVVwZGF0ZWQudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBa0IsWUFBWTtBQVd2QixTQUFTLFFBQVEsS0FBYztBQUdwQyxTQUFPO0FBQ1Q7QUFFTyxTQUFTLFNBQVMsS0FBMkM7QUFDbEUsTUFBSTtBQUNGLFVBQU0sUUFBUSxJQUFJO0FBRWxCLFFBQUksQ0FBQyxPQUFPO0FBQ1YsV0FBSyxNQUFNLHNDQUFzQyxtQkFBbUI7QUFBQSxJQUN0RTtBQUVBLFVBQU0sRUFBRSxVQUFVLFNBQVMsSUFBSSxJQUFJO0FBR25DLFFBQUksTUFBTSxhQUFhLFVBQVU7QUFDL0IsV0FBSztBQUFBLFFBQ0gsa0RBQWtELFFBQVEsU0FBUyxNQUFNLFFBQVE7QUFBQSxRQUNqRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBR0EsUUFBSSxNQUFNLGFBQWEsVUFBVTtBQUMvQixXQUFLO0FBQUEsUUFDSCxrREFBa0QsUUFBUSxTQUFTLE1BQU0sUUFBUTtBQUFBLFFBQ2pGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFHQSxRQUFJLENBQUMsTUFBTSxjQUFjO0FBQ3ZCLFlBQU0sZUFBZSxDQUFDO0FBQUEsSUFDeEI7QUFFQSxXQUFPO0FBQUEsRUFDVCxTQUFTLEtBQVU7QUFDakIsU0FBSztBQUFBLE1BQ0gsSUFBSSxXQUFXO0FBQUEsTUFDZixJQUFJLGFBQWE7QUFBQSxJQUNuQjtBQUFBLEVBQ0Y7QUFDRjsiLAogICJuYW1lcyI6IFtdCn0K
