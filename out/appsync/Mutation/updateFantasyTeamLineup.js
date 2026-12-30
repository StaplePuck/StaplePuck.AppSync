// appsync/resolvers/Mutation/updateFantasyTeamLineup.ts
import { util } from "@aws-appsync/utils";

// appsync/resolvers/userUtil.ts
function getUserId(identity) {
  if (!identity) return null;
  if (identity.sub && typeof identity.sub === "string") {
    return identity.sub;
  }
  if (identity.issuer && identity.sub && typeof identity.sub === "string") {
    return identity.sub;
  }
  if (identity.resolverContext && typeof identity.resolverContext.sub === "string") {
    return identity.resolverContext.sub;
  }
  return null;
}

// appsync/resolvers/Mutation/updateFantasyTeamLineup.ts
function request(ctx) {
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
function response(ctx) {
  return ctx.result;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vdXBkYXRlRmFudGFzeVRlYW1MaW5ldXAudHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvdXNlclV0aWwudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBa0IsWUFBWTs7O0FDRXZCLFNBQVMsVUFBVSxVQUE4QjtBQUN0RCxNQUFJLENBQUMsU0FBVSxRQUFPO0FBR3RCLE1BQUksU0FBUyxPQUFPLE9BQU8sU0FBUyxRQUFRLFVBQVU7QUFDcEQsV0FBTyxTQUFTO0FBQUEsRUFDbEI7QUFHQSxNQUFJLFNBQVMsVUFBVSxTQUFTLE9BQU8sT0FBTyxTQUFTLFFBQVEsVUFBVTtBQUN2RSxXQUFPLFNBQVM7QUFBQSxFQUNsQjtBQUdBLE1BQ0UsU0FBUyxtQkFDVCxPQUFPLFNBQVMsZ0JBQWdCLFFBQVEsVUFDeEM7QUFDQSxXQUFPLFNBQVMsZ0JBQWdCO0FBQUEsRUFDbEM7QUFFQSxTQUFPO0FBQ1Q7OztBRHBCTyxTQUFTLFFBQVEsS0FBbUQ7QUFDekUsUUFBTSxFQUFFLElBQUkscUJBQXFCLElBQUksSUFBSSxLQUFLO0FBRTlDLE1BQUksQ0FBQyxNQUFNLENBQUMsTUFBTSxRQUFRLG9CQUFvQixLQUFLLHFCQUFxQixXQUFXLEdBQUc7QUFDcEYsU0FBSyxNQUFNLHNEQUFzRCxpQkFBaUI7QUFBQSxFQUNwRjtBQUVBLFFBQU0sU0FBUyxVQUFVLElBQUksUUFBUTtBQUNyQyxNQUFJLENBQUMsUUFBUTtBQUNYLFNBQUssTUFBTSwyQkFBMkIsY0FBYztBQUFBLEVBQ3REO0FBRUEsU0FBTztBQUFBLElBQ0wsV0FBVztBQUFBLElBQ1gsU0FBUztBQUFBLE1BQ1AsZUFBZTtBQUFBLE1BQ2YsUUFBUTtBQUFBLE1BQ1I7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGO0FBRU8sU0FBUyxTQUFTLEtBQWM7QUFDckMsU0FBTyxJQUFJO0FBQ2I7IiwKICAibmFtZXMiOiBbXQp9Cg==
