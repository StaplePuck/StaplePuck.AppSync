// appsync/resolvers/Mutation/addNotificationToken.ts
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

// appsync/resolvers/Mutation/addNotificationToken.ts
function request(ctx) {
  const { token } = ctx.arguments.input;
  const id = getUserId(ctx.identity);
  const entry = { token, created: util.time.nowISO8601() };
  return {
    operation: "UpdateItem",
    key: { PK: `USER#${id}`, SK: `USER#${id}` },
    update: {
      expression: "SET notificationTokens = list_append(notificationTokens, :token)",
      expressionValues: { ":token": [entry] }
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vYWRkTm90aWZpY2F0aW9uVG9rZW4udHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvdXNlclV0aWwudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBa0IsWUFBWTs7O0FDRXZCLFNBQVMsVUFBVSxVQUE4QjtBQUN0RCxNQUFJLENBQUMsU0FBVSxRQUFPO0FBR3RCLE1BQUksU0FBUyxPQUFPLE9BQU8sU0FBUyxRQUFRLFVBQVU7QUFDcEQsV0FBTyxTQUFTO0FBQUEsRUFDbEI7QUFHQSxNQUFJLFNBQVMsVUFBVSxTQUFTLE9BQU8sT0FBTyxTQUFTLFFBQVEsVUFBVTtBQUN2RSxXQUFPLFNBQVM7QUFBQSxFQUNsQjtBQUdBLE1BQ0UsU0FBUyxtQkFDVCxPQUFPLFNBQVMsZ0JBQWdCLFFBQVEsVUFDeEM7QUFDQSxXQUFPLFNBQVMsZ0JBQWdCO0FBQUEsRUFDbEM7QUFFQSxTQUFPO0FBQ1Q7OztBRHJCTyxTQUFTLFFBQVEsS0FBYztBQUNwQyxRQUFNLEVBQUUsTUFBTSxJQUFJLElBQUksVUFBVTtBQUNoQyxRQUFNLEtBQUssVUFBVSxJQUFJLFFBQVE7QUFFakMsUUFBTSxRQUFRLEVBQUUsT0FBTyxTQUFTLEtBQUssS0FBSyxXQUFXLEVBQUU7QUFFdkQsU0FBTztBQUFBLElBQ0wsV0FBVztBQUFBLElBQ1gsS0FBSyxFQUFFLElBQUksUUFBUSxFQUFFLElBQUksSUFBSSxRQUFRLEVBQUUsR0FBRztBQUFBLElBQzFDLFFBQVE7QUFBQSxNQUNOLFlBQVk7QUFBQSxNQUNaLGtCQUFrQixFQUFFLFVBQVUsQ0FBQyxLQUFLLEVBQUU7QUFBQSxJQUN4QztBQUFBLEVBQ0Y7QUFDRjtBQUVPLFNBQVMsU0FBUyxLQUFjO0FBQ3JDLFNBQU8sSUFBSTtBQUNiOyIsCiAgIm5hbWVzIjogW10KfQo=
