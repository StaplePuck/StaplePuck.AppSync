// appsync/resolvers/Query/user.ts
import { util as util2 } from "@aws-appsync/utils";

// appsync/resolvers/utils.ts
function pkUser(id) {
  return `USER#${id}`;
}
function skUser(id) {
  return `USER#${id}`;
}

// appsync/resolvers/dynamo.ts
import { util } from "@aws-appsync/utils";
function getItem({ pk, sk }) {
  return {
    operation: "GetItem",
    key: { PK: pk, SK: sk }
  };
}
function safeGetItem(ctx) {
  const result = ctx.prev?.result;
  if (!result) {
    util.error("Empty result from DynamoDB", "InternalError");
  }
  return result;
}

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

// appsync/resolvers/Query/user.ts
function request(ctx) {
  const userId = getUserId(ctx.identity);
  if (userId === null) {
    util2.error("Authentication required", "Unauthorized");
  }
  const PK = pkUser(userId);
  const SK = skUser(userId);
  return getItem({
    table: ctx.env.TableName,
    pk: PK,
    sk: SK
  });
}
function response(ctx) {
  if (ctx.error) {
    util2.error(ctx.error.message, ctx.error.type);
  }
  const user = safeGetItem(ctx);
  if (!user) {
    util2.error("User not found", "NotFound");
  }
  return user;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvdXNlci50cyIsICIuLi8uLi8uLi9hcHBzeW5jL3Jlc29sdmVycy91dGlscy50cyIsICIuLi8uLi8uLi9hcHBzeW5jL3Jlc29sdmVycy9keW5hbW8udHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvdXNlclV0aWwudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBUyxRQUFBQSxhQUFxQjs7O0FDcUZ2QixTQUFTLE9BQU8sSUFBZ0I7QUFDckMsU0FBTyxRQUFRLEVBQUU7QUFDbkI7QUFFTyxTQUFTLE9BQU8sSUFBZ0I7QUFDckMsU0FBTyxRQUFRLEVBQUU7QUFDbkI7OztBQzNGQSxTQUFTLFlBQXFCO0FBZ0d2QixTQUFTLFFBQVEsRUFBRSxJQUFJLEdBQUcsR0FBd0M7QUFDdkUsU0FBTztBQUFBLElBQ0wsV0FBVztBQUFBLElBQ1gsS0FBSyxFQUFFLElBQUksSUFBSSxJQUFJLEdBQUc7QUFBQSxFQUN4QjtBQUNGO0FBS08sU0FBUyxZQUFxQixLQUFpQjtBQUNwRCxRQUFNLFNBQVMsSUFBSSxNQUFNO0FBRXpCLE1BQUksQ0FBQyxRQUFRO0FBQ1gsU0FBSyxNQUFNLDhCQUE4QixlQUFlO0FBQUEsRUFDMUQ7QUFFQSxTQUFPO0FBQ1Q7OztBQ2hITyxTQUFTLFVBQVUsVUFBOEI7QUFDdEQsTUFBSSxDQUFDLFNBQVUsUUFBTztBQUd0QixNQUFJLFNBQVMsT0FBTyxPQUFPLFNBQVMsUUFBUSxVQUFVO0FBQ3BELFdBQU8sU0FBUztBQUFBLEVBQ2xCO0FBR0EsTUFBSSxTQUFTLFVBQVUsU0FBUyxPQUFPLE9BQU8sU0FBUyxRQUFRLFVBQVU7QUFDdkUsV0FBTyxTQUFTO0FBQUEsRUFDbEI7QUFHQSxNQUNFLFNBQVMsbUJBQ1QsT0FBTyxTQUFTLGdCQUFnQixRQUFRLFVBQ3hDO0FBQ0EsV0FBTyxTQUFTLGdCQUFnQjtBQUFBLEVBQ2xDO0FBRUEsU0FBTztBQUNUOzs7QUhsQk8sU0FBUyxRQUFRLEtBQWM7QUFDcEMsUUFBTSxTQUFTLFVBQVUsSUFBSSxRQUFRO0FBRXJDLE1BQUksV0FBVyxNQUFNO0FBQ25CLElBQUFDLE1BQUssTUFBTSwyQkFBMkIsY0FBYztBQUFBLEVBQ3REO0FBRUEsUUFBTSxLQUFLLE9BQU8sTUFBTTtBQUN4QixRQUFNLEtBQUssT0FBTyxNQUFNO0FBRXhCLFNBQU8sUUFBUTtBQUFBLElBQ2IsT0FBTyxJQUFJLElBQUk7QUFBQSxJQUNmLElBQUk7QUFBQSxJQUNKLElBQUk7QUFBQSxFQUNOLENBQUM7QUFDSDtBQUVPLFNBQVMsU0FBUyxLQUFvQjtBQUMzQyxNQUFJLElBQUksT0FBTztBQUNiLElBQUFBLE1BQUssTUFBTSxJQUFJLE1BQU0sU0FBUyxJQUFJLE1BQU0sSUFBSTtBQUFBLEVBQzlDO0FBRUEsUUFBTSxPQUFPLFlBQWtCLEdBQUc7QUFFbEMsTUFBSSxDQUFDLE1BQU07QUFDVCxJQUFBQSxNQUFLLE1BQU0sa0JBQWtCLFVBQVU7QUFBQSxFQUN6QztBQUVBLFNBQU87QUFDVDsiLAogICJuYW1lcyI6IFsidXRpbCIsICJ1dGlsIl0KfQo=
