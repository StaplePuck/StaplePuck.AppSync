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
function buildGSI2PK(type, id) {
  return `${type}#${id}`;
}

// appsync/resolvers/Query/getFantasyTeamsForPlayer.ts
function request(ctx) {
  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: buildGSI2PK("LEAGUE", ctx.args.leagueId),
    skPrefix: `PLAYER#${ctx.args.playerId}`,
    limitDefault: 200
  });
}
function response(ctx) {
  const { items } = safeResponse(ctx);
  return items;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL3V0aWxzLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL1F1ZXJ5L2dldEZhbnRhc3lUZWFtc0ZvclBsYXllci50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFTLFlBQXFCO0FBNkJ2QixTQUFTLFlBQVk7QUFBQSxFQUMxQjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0EsZUFBZTtBQUNqQixHQUEwQztBQUN4QyxRQUFNLFFBQVEsSUFBSSxLQUFLLFNBQVM7QUFFaEMsUUFBTSxNQUEwQjtBQUFBLElBQzlCLFdBQVc7QUFBQSxJQUNYLE9BQU87QUFBQSxNQUNMLFlBQVk7QUFBQSxNQUNaLGtCQUFrQixFQUFFLE9BQU8sR0FBRztBQUFBLElBQ2hDO0FBQUEsSUFDQTtBQUFBLElBQ0EsV0FBVyxJQUFJLEtBQUs7QUFBQSxFQUN0QjtBQUVBLE1BQUksT0FBTztBQUNULFFBQUksUUFBUTtBQUFBLEVBQ2Q7QUFFQSxNQUFJLFVBQVU7QUFDWixRQUFJLE1BQU0sY0FBYztBQUN4QixRQUFJLE1BQU0saUJBQWlCLEtBQUssSUFBSTtBQUFBLEVBQ3RDO0FBRUEsU0FBTztBQUNUO0FBS08sU0FBUyxhQUNkLEtBQzBDO0FBQzFDLFFBQU0sU0FBUyxJQUFJLE1BQU07QUFFekIsTUFBSSxDQUFDLFFBQVE7QUFDWCxTQUFLLE1BQU0sOEJBQThCLGVBQWU7QUFBQSxFQUMxRDtBQUVBLFNBQU87QUFBQSxJQUNMLE9BQU8sTUFBTSxRQUFRLE9BQU8sS0FBSyxJQUFLLE9BQU8sUUFBZ0IsQ0FBQztBQUFBLElBQzlELFdBQVcsT0FBTyxhQUFhO0FBQUEsRUFDakM7QUFDRjs7O0FDeUZPLFNBQVMsWUFBWSxNQUFjLElBQWdCO0FBQ3hELFNBQU8sR0FBRyxJQUFJLElBQUksRUFBRTtBQUN0Qjs7O0FDbEtPLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLFNBQU8sWUFBWTtBQUFBLElBQ2pCO0FBQUEsSUFDQSxPQUFPO0FBQUEsSUFDUCxJQUFJLFlBQVksVUFBVSxJQUFJLEtBQUssUUFBUTtBQUFBLElBQzNDLFVBQVUsVUFBVSxJQUFJLEtBQUssUUFBUTtBQUFBLElBQ3JDLGNBQWM7QUFBQSxFQUNoQixDQUFDO0FBQ0g7QUFFTyxTQUFTLFNBQVMsS0FBNkI7QUFDcEQsUUFBTSxFQUFFLE1BQU0sSUFBSSxhQUEwQixHQUFHO0FBQy9DLFNBQU87QUFDVDsiLAogICJuYW1lcyI6IFtdCn0K
