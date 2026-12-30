// appsync/resolvers/utils.ts
function pkLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}
function skLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}

// appsync/resolvers/Mutation/updateLeagueSettings.ts
import {
  util
} from "@aws-appsync/utils";
function request(ctx) {
  const { leagueId, settings } = ctx.args;
  return {
    operation: "UpdateItem",
    key: {
      PK: pkLeague(leagueId),
      SK: skLeague(leagueId)
    },
    update: {
      expression: "SET settings = :s",
      expressionValues: {
        ":s": settings
      }
    }
  };
}
function response(ctx) {
  try {
    const result = ctx.prev?.result;
    if (!result) {
      util.error("Empty mutation result", "InternalError");
    }
    return {
      __typename: "MutationResult",
      success: true
    };
  } catch (err) {
    util.error(
      err.message ?? "UpdateLeagueSettingsResponseError",
      err.errorType ?? "InternalError"
    );
  }
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvdXRpbHMudHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vdXBkYXRlTGVhZ3VlU2V0dGluZ3MudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBcUJPLFNBQVMsU0FBUyxVQUFzQjtBQUM3QyxTQUFPLFVBQVUsUUFBUTtBQUMzQjtBQUVPLFNBQVMsU0FBUyxVQUFzQjtBQUM3QyxTQUFPLFVBQVUsUUFBUTtBQUMzQjs7O0FDMUJBO0FBQUEsRUFFRTtBQUFBLE9BQ0s7QUFVQSxTQUFTLFFBQ2QsS0FDQTtBQUNBLFFBQU0sRUFBRSxVQUFVLFNBQVMsSUFBSSxJQUFJO0FBRW5DLFNBQU87QUFBQSxJQUNMLFdBQVc7QUFBQSxJQUNYLEtBQUs7QUFBQSxNQUNILElBQUksU0FBUyxRQUFRO0FBQUEsTUFDckIsSUFBSSxTQUFTLFFBQVE7QUFBQSxJQUN2QjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ04sWUFBWTtBQUFBLE1BQ1osa0JBQWtCO0FBQUEsUUFDaEIsTUFBTTtBQUFBLE1BQ1I7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGO0FBS08sU0FBUyxTQUFTLEtBQThCO0FBQ3JELE1BQUk7QUFDRixVQUFNLFNBQVMsSUFBSSxNQUFNO0FBQ3pCLFFBQUksQ0FBQyxRQUFRO0FBQ1gsV0FBSyxNQUFNLHlCQUF5QixlQUFlO0FBQUEsSUFDckQ7QUFFQSxXQUFPO0FBQUEsTUFDTCxZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsSUFDWDtBQUFBLEVBQ0YsU0FBUyxLQUFVO0FBQ2pCLFNBQUs7QUFBQSxNQUNILElBQUksV0FBVztBQUFBLE1BQ2YsSUFBSSxhQUFhO0FBQUEsSUFDbkI7QUFBQSxFQUNGO0FBQ0Y7IiwKICAibmFtZXMiOiBbXQp9Cg==
