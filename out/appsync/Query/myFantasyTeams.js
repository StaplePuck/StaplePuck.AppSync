// appsync/resolvers/Query/myFantasyTeams.ts
import { util as util2 } from "@aws-appsync/utils";

// appsync/resolvers/dynamo.ts
import { util } from "@aws-appsync/utils";
function queryDynamo({
  ctx,
  index,
  pk,
  skPrefix,
  limitDefault = 50
}) {
  const limit = ctx.args.limit ?? limitDefault;
  const req = {
    operation: "Query",
    query: {
      expression: "PK = :pk",
      expressionValues: { ":pk": pk }
    },
    limit,
    nextToken: ctx.args.nextToken
  };
  if (index) {
    req.index = index;
  }
  if (skPrefix) {
    req.query.expression += " AND begins_with(SK, :sk)";
    req.query.expressionValues[":sk"] = skPrefix;
  }
  return req;
}
function safeResponse(ctx) {
  const result = ctx.prev?.result;
  if (!result) {
    util.error("Empty result from DynamoDB", "InternalError");
  }
  return {
    items: Array.isArray(result.items) ? result.items : [],
    nextToken: result.nextToken ?? null
  };
}

// appsync/resolvers/utils.ts
function gsi1PKUser(extId) {
  return `USER#${extId}`;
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

// appsync/resolvers/Query/myFantasyTeams.ts
function request(ctx) {
  const userId = getUserId(ctx.identity);
  if (userId === null) {
    util2.error("Authentication required", "Unauthorized");
  }
  return queryDynamo({
    ctx,
    index: "GSI1",
    pk: gsi1PKUser(userId),
    skPrefix: "FANTASYTEAM#",
    limitDefault: 100
  });
}
function response(ctx) {
  return safeResponse(ctx);
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvbXlGYW50YXN5VGVhbXMudHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL3V0aWxzLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL3VzZXJVdGlsLnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQWtCLFFBQUFBLGFBQVk7OztBQ0E5QixTQUFTLFlBQXFCO0FBNkJ2QixTQUFTLFlBQVk7QUFBQSxFQUMxQjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0EsZUFBZTtBQUNqQixHQUEwQztBQUN4QyxRQUFNLFFBQVEsSUFBSSxLQUFLLFNBQVM7QUFFaEMsUUFBTSxNQUEwQjtBQUFBLElBQzlCLFdBQVc7QUFBQSxJQUNYLE9BQU87QUFBQSxNQUNMLFlBQVk7QUFBQSxNQUNaLGtCQUFrQixFQUFFLE9BQU8sR0FBRztBQUFBLElBQ2hDO0FBQUEsSUFDQTtBQUFBLElBQ0EsV0FBVyxJQUFJLEtBQUs7QUFBQSxFQUN0QjtBQUVBLE1BQUksT0FBTztBQUNULFFBQUksUUFBUTtBQUFBLEVBQ2Q7QUFFQSxNQUFJLFVBQVU7QUFDWixRQUFJLE1BQU0sY0FBYztBQUN4QixRQUFJLE1BQU0saUJBQWlCLEtBQUssSUFBSTtBQUFBLEVBQ3RDO0FBRUEsU0FBTztBQUNUO0FBS08sU0FBUyxhQUNkLEtBQzBDO0FBQzFDLFFBQU0sU0FBUyxJQUFJLE1BQU07QUFFekIsTUFBSSxDQUFDLFFBQVE7QUFDWCxTQUFLLE1BQU0sOEJBQThCLGVBQWU7QUFBQSxFQUMxRDtBQUVBLFNBQU87QUFBQSxJQUNMLE9BQU8sTUFBTSxRQUFRLE9BQU8sS0FBSyxJQUFLLE9BQU8sUUFBZ0IsQ0FBQztBQUFBLElBQzlELFdBQVcsT0FBTyxhQUFhO0FBQUEsRUFDakM7QUFDRjs7O0FDaURPLFNBQVMsV0FBVyxPQUFtQjtBQUM1QyxTQUFPLFFBQVEsS0FBSztBQUN0Qjs7O0FDN0hPLFNBQVMsVUFBVSxVQUE4QjtBQUN0RCxNQUFJLENBQUMsU0FBVSxRQUFPO0FBR3RCLE1BQUksU0FBUyxPQUFPLE9BQU8sU0FBUyxRQUFRLFVBQVU7QUFDcEQsV0FBTyxTQUFTO0FBQUEsRUFDbEI7QUFHQSxNQUFJLFNBQVMsVUFBVSxTQUFTLE9BQU8sT0FBTyxTQUFTLFFBQVEsVUFBVTtBQUN2RSxXQUFPLFNBQVM7QUFBQSxFQUNsQjtBQUdBLE1BQ0UsU0FBUyxtQkFDVCxPQUFPLFNBQVMsZ0JBQWdCLFFBQVEsVUFDeEM7QUFDQSxXQUFPLFNBQVMsZ0JBQWdCO0FBQUEsRUFDbEM7QUFFQSxTQUFPO0FBQ1Q7OztBSGZPLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLFFBQU0sU0FBUyxVQUFVLElBQUksUUFBUTtBQUVyQyxNQUFJLFdBQVcsTUFBTTtBQUNuQixJQUFBQyxNQUFLLE1BQU0sMkJBQTJCLGNBQWM7QUFBQSxFQUN0RDtBQUVBLFNBQU8sWUFBWTtBQUFBLElBQ2pCO0FBQUEsSUFDQSxPQUFPO0FBQUEsSUFDUCxJQUFJLFdBQVcsTUFBTTtBQUFBLElBQ3JCLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNoQixDQUFDO0FBQ0g7QUFFTyxTQUFTLFNBQVMsS0FBa0U7QUFDekYsU0FBTyxhQUEwQixHQUFHO0FBQ3RDOyIsCiAgIm5hbWVzIjogWyJ1dGlsIiwgInV0aWwiXQp9Cg==
