// appsync/resolvers/Query/fantasyLeaguePlayers.ts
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
function gsi2PKLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}

// appsync/resolvers/Query/fantasyLeaguePlayers.ts
function request(ctx) {
  const { leagueId } = ctx.args;
  if (!leagueId) {
    util2.error("leagueId is required", "BadRequest");
  }
  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: gsi2PKLeague(leagueId),
    skPrefix: "PLAYER#",
    limitDefault: 200
  });
}
function response(ctx) {
  return safeResponse(ctx);
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvZmFudGFzeUxlYWd1ZVBsYXllcnMudHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL3V0aWxzLnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQWtCLFFBQUFBLGFBQVk7OztBQ0E5QixTQUFTLFlBQXFCO0FBNkJ2QixTQUFTLFlBQVk7QUFBQSxFQUMxQjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0EsZUFBZTtBQUNqQixHQUEwQztBQUN4QyxRQUFNLFFBQVEsSUFBSSxLQUFLLFNBQVM7QUFFaEMsUUFBTSxNQUEwQjtBQUFBLElBQzlCLFdBQVc7QUFBQSxJQUNYLE9BQU87QUFBQSxNQUNMLFlBQVk7QUFBQSxNQUNaLGtCQUFrQixFQUFFLE9BQU8sR0FBRztBQUFBLElBQ2hDO0FBQUEsSUFDQTtBQUFBLElBQ0EsV0FBVyxJQUFJLEtBQUs7QUFBQSxFQUN0QjtBQUVBLE1BQUksT0FBTztBQUNULFFBQUksUUFBUTtBQUFBLEVBQ2Q7QUFFQSxNQUFJLFVBQVU7QUFDWixRQUFJLE1BQU0sY0FBYztBQUN4QixRQUFJLE1BQU0saUJBQWlCLEtBQUssSUFBSTtBQUFBLEVBQ3RDO0FBRUEsU0FBTztBQUNUO0FBS08sU0FBUyxhQUNkLEtBQzBDO0FBQzFDLFFBQU0sU0FBUyxJQUFJLE1BQU07QUFFekIsTUFBSSxDQUFDLFFBQVE7QUFDWCxTQUFLLE1BQU0sOEJBQThCLGVBQWU7QUFBQSxFQUMxRDtBQUVBLFNBQU87QUFBQSxJQUNMLE9BQU8sTUFBTSxRQUFRLE9BQU8sS0FBSyxJQUFLLE9BQU8sUUFBZ0IsQ0FBQztBQUFBLElBQzlELFdBQVcsT0FBTyxhQUFhO0FBQUEsRUFDakM7QUFDRjs7O0FDcUVPLFNBQVMsYUFBYSxVQUFzQjtBQUNqRCxTQUFPLFVBQVUsUUFBUTtBQUMzQjs7O0FGMUlPLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLFFBQU0sRUFBRSxTQUFTLElBQUksSUFBSTtBQUV6QixNQUFJLENBQUMsVUFBVTtBQUNiLElBQUFDLE1BQUssTUFBTSx3QkFBd0IsWUFBWTtBQUFBLEVBQ2pEO0FBRUEsU0FBTyxZQUFZO0FBQUEsSUFDakI7QUFBQSxJQUNBLE9BQU87QUFBQSxJQUNQLElBQUksYUFBYSxRQUFRO0FBQUEsSUFDekIsVUFBVTtBQUFBLElBQ1YsY0FBYztBQUFBLEVBQ2hCLENBQUM7QUFDSDtBQUVPLFNBQVMsU0FBUyxLQUE2RDtBQUNwRixTQUFPLGFBQXFCLEdBQUc7QUFDakM7IiwKICAibmFtZXMiOiBbInV0aWwiLCAidXRpbCJdCn0K
