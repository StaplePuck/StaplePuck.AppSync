// appsync/resolvers/auth/gmOnly.ts
import { util } from "@aws-appsync/utils";
function response(ctx) {
  const userId = ctx.identity?.sub;
  const team = ctx.prev.result;
  if (!team) {
    util.error("Team not found", "NotFound");
  }
  if (team.gmId !== userId) {
    util.error("Only the GM can modify this team", "Unauthorized");
  }
  return team;
}
export {
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvYXV0aC9nbU9ubHkudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBUyxZQUFZO0FBRWQsU0FBUyxTQUFTLEtBQUs7QUFDNUIsUUFBTSxTQUFTLElBQUksVUFBVTtBQUM3QixRQUFNLE9BQU8sSUFBSSxLQUFLO0FBRXRCLE1BQUksQ0FBQyxNQUFNO0FBQ1QsU0FBSyxNQUFNLGtCQUFrQixVQUFVO0FBQUEsRUFDekM7QUFFQSxNQUFJLEtBQUssU0FBUyxRQUFRO0FBQ3hCLFNBQUssTUFBTSxvQ0FBb0MsY0FBYztBQUFBLEVBQy9EO0FBRUEsU0FBTztBQUNUOyIsCiAgIm5hbWVzIjogW10KfQo=
