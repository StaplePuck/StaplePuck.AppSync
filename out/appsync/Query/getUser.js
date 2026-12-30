// appsync/resolvers/Query/getUser.ts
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

// appsync/resolvers/Query/getUser.ts
function request(ctx) {
  const userId = getUserId(ctx.identity);
  const PK = `USER#${userId}`;
  const SK = PK;
  const { TableName } = ctx.env;
  return {
    operation: "GetItem",
    key: util.dynamodb.toMapValues({ PK, SK }),
    table: TableName
  };
}
function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  const user = ctx.prev?.result;
  if (!user) {
    util.error("User not found", "NotFound");
  }
  ctx.stash.user = user;
  return user;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvZ2V0VXNlci50cyIsICIuLi8uLi8uLi9hcHBzeW5jL3Jlc29sdmVycy91c2VyVXRpbC50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFTLFlBQXFCOzs7QUNFdkIsU0FBUyxVQUFVLFVBQThCO0FBQ3RELE1BQUksQ0FBQyxTQUFVLFFBQU87QUFHdEIsTUFBSSxTQUFTLE9BQU8sT0FBTyxTQUFTLFFBQVEsVUFBVTtBQUNwRCxXQUFPLFNBQVM7QUFBQSxFQUNsQjtBQUdBLE1BQUksU0FBUyxVQUFVLFNBQVMsT0FBTyxPQUFPLFNBQVMsUUFBUSxVQUFVO0FBQ3ZFLFdBQU8sU0FBUztBQUFBLEVBQ2xCO0FBR0EsTUFDRSxTQUFTLG1CQUNULE9BQU8sU0FBUyxnQkFBZ0IsUUFBUSxVQUN4QztBQUNBLFdBQU8sU0FBUyxnQkFBZ0I7QUFBQSxFQUNsQztBQUVBLFNBQU87QUFDVDs7O0FEakJPLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLFFBQU0sU0FBUyxVQUFVLElBQUksUUFBUTtBQUNyQyxRQUFNLEtBQUssUUFBUSxNQUFNO0FBQ3pCLFFBQU0sS0FBSztBQUVYLFFBQU0sRUFBRSxVQUFVLElBQUksSUFBSTtBQUUxQixTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxLQUFLLEtBQUssU0FBUyxZQUFZLEVBQUUsSUFBSSxHQUFHLENBQUM7QUFBQSxJQUN6QyxPQUFPO0FBQUEsRUFDVDtBQUNGO0FBRU8sU0FBUyxTQUFTLEtBQW9CO0FBQzNDLE1BQUksSUFBSSxPQUFPO0FBQ2IsU0FBSyxNQUFNLElBQUksTUFBTSxTQUFTLElBQUksTUFBTSxJQUFJO0FBQUEsRUFDOUM7QUFFQSxRQUFNLE9BQU8sSUFBSSxNQUFNO0FBQ3ZCLE1BQUksQ0FBQyxNQUFNO0FBQ1QsU0FBSyxNQUFNLGtCQUFrQixVQUFVO0FBQUEsRUFDekM7QUFFQSxNQUFJLE1BQU0sT0FBTztBQUNqQixTQUFPO0FBQ1Q7IiwKICAibmFtZXMiOiBbXQp9Cg==
