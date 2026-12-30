// appsync/resolvers/Subscription/fantasyTeamScoreUpdated.ts
import { util } from "@aws-appsync/utils";
function request(ctx) {
  const { fantasyTeamId, leagueId } = ctx.args;
  return {
    operation: "Invoke",
    payload: {
      fantasyTeamId,
      leagueId
    }
  };
}
function response(ctx) {
  try {
    const event = ctx.result;
    if (!event) {
      util.error("Missing subscription event payload", "SubscriptionError");
    }
    const { fantasyTeamId, leagueId } = ctx.args;
    if (event.id !== fantasyTeamId) {
      util.error("FantasyTeamId mismatch in subscription event", "SubscriptionFilterError");
    }
    if (event.league?.id && event.league.id !== leagueId) {
      util.error("LeagueId mismatch in subscription event", "SubscriptionFilterError");
    }
    return event;
  } catch (err) {
    util.error(
      err.message ?? "FantasyTeamScoreUpdatedResponseError",
      err.errorType ?? "InternalError"
    );
  }
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvU3Vic2NyaXB0aW9uL2ZhbnRhc3lUZWFtU2NvcmVVcGRhdGVkLnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQVMsWUFBcUI7QUFHdkIsU0FBUyxRQUFRLEtBQWM7QUFDcEMsUUFBTSxFQUFFLGVBQWUsU0FBUyxJQUFJLElBQUk7QUFFeEMsU0FBTztBQUFBLElBQ0wsV0FBVztBQUFBLElBQ1gsU0FBUztBQUFBLE1BQ1A7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFDRjtBQUVPLFNBQVMsU0FBUyxLQUEyQjtBQUNsRCxNQUFJO0FBQ0YsVUFBTSxRQUFRLElBQUk7QUFFbEIsUUFBSSxDQUFDLE9BQU87QUFDVixXQUFLLE1BQU0sc0NBQXNDLG1CQUFtQjtBQUFBLElBQ3RFO0FBR0EsVUFBTSxFQUFFLGVBQWUsU0FBUyxJQUFJLElBQUk7QUFFeEMsUUFBSSxNQUFNLE9BQU8sZUFBZTtBQUM5QixXQUFLLE1BQU0sZ0RBQWdELHlCQUF5QjtBQUFBLElBQ3RGO0FBRUEsUUFBSSxNQUFNLFFBQVEsTUFBTSxNQUFNLE9BQU8sT0FBTyxVQUFVO0FBQ3BELFdBQUssTUFBTSwyQ0FBMkMseUJBQXlCO0FBQUEsSUFDakY7QUFFQSxXQUFPO0FBQUEsRUFDVCxTQUFTLEtBQVU7QUFDakIsU0FBSztBQUFBLE1BQ0gsSUFBSSxXQUFXO0FBQUEsTUFDZixJQUFJLGFBQWE7QUFBQSxJQUNuQjtBQUFBLEVBQ0Y7QUFDRjsiLAogICJuYW1lcyI6IFtdCn0K
