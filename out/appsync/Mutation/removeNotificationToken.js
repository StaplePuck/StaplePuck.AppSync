// appsync/resolvers/Mutation/removeNotificationToken.ts
import { util } from "@aws-appsync/utils";
function request(ctx) {
  const { userId, token } = ctx.arguments.input;
  const user = ctx.prev.result;
  const tokens = user.notificationTokens;
  const index = tokens.findIndex((t) => t.token === token);
  if (index < 0) {
    util.error("Token not found", "NotFound");
  }
  return {
    operation: "UpdateItem",
    key: {
      PK: `USER#${userId}`,
      SK: `USER#${userId}`
    },
    update: {
      expression: `REMOVE notificationTokens[${index}]`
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vcmVtb3ZlTm90aWZpY2F0aW9uVG9rZW4udHMiXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBa0IsWUFBWTtBQU92QixTQUFTLFFBQVEsS0FBYztBQUNwQyxRQUFNLEVBQUUsUUFBUSxNQUFNLElBQUksSUFBSSxVQUFVO0FBQ3hDLFFBQU0sT0FBTyxJQUFJLEtBQUs7QUFFdEIsUUFBTSxTQUFTLEtBQUs7QUFFcEIsUUFBTSxRQUFRLE9BQU8sVUFBVSxPQUFLLEVBQUUsVUFBVSxLQUFLO0FBRXJELE1BQUksUUFBUSxHQUFHO0FBQ2IsU0FBSyxNQUFNLG1CQUFtQixVQUFVO0FBQUEsRUFDMUM7QUFFQSxTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxLQUFLO0FBQUEsTUFDSCxJQUFJLFFBQVEsTUFBTTtBQUFBLE1BQ2xCLElBQUksUUFBUSxNQUFNO0FBQUEsSUFDcEI7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOLFlBQVksNkJBQTZCLEtBQUs7QUFBQSxJQUNoRDtBQUFBLEVBQ0Y7QUFDRjtBQUVPLFNBQVMsU0FBUyxLQUFjO0FBQ3JDLFNBQU8sSUFBSTtBQUNiOyIsCiAgIm5hbWVzIjogW10KfQo=
