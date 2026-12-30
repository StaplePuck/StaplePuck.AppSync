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

// appsync/resolvers/Query/playerStatsOnDate.ts
function request(ctx) {
  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: buildGSI2PK("SEASON", ctx.args.seasonId),
    skPrefix: `#DATE#${ctx.args.gameDate}`,
    limitDefault: 500
  });
}
function response(ctx) {
  const { items } = safeResponse(ctx);
  ctx.stash.leagueTeams = items;
  return items;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL3V0aWxzLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL1F1ZXJ5L3BsYXllclN0YXRzT25EYXRlLnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQVMsWUFBcUI7QUE2QnZCLFNBQVMsWUFBWTtBQUFBLEVBQzFCO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQSxlQUFlO0FBQ2pCLEdBQTBDO0FBQ3hDLFFBQU0sUUFBUSxJQUFJLEtBQUssU0FBUztBQUVoQyxRQUFNLE1BQTBCO0FBQUEsSUFDOUIsV0FBVztBQUFBLElBQ1gsT0FBTztBQUFBLE1BQ0wsWUFBWTtBQUFBLE1BQ1osa0JBQWtCLEVBQUUsT0FBTyxHQUFHO0FBQUEsSUFDaEM7QUFBQSxJQUNBO0FBQUEsSUFDQSxXQUFXLElBQUksS0FBSztBQUFBLEVBQ3RCO0FBRUEsTUFBSSxPQUFPO0FBQ1QsUUFBSSxRQUFRO0FBQUEsRUFDZDtBQUVBLE1BQUksVUFBVTtBQUNaLFFBQUksTUFBTSxjQUFjO0FBQ3hCLFFBQUksTUFBTSxpQkFBaUIsS0FBSyxJQUFJO0FBQUEsRUFDdEM7QUFFQSxTQUFPO0FBQ1Q7QUFLTyxTQUFTLGFBQ2QsS0FDMEM7QUFDMUMsUUFBTSxTQUFTLElBQUksTUFBTTtBQUV6QixNQUFJLENBQUMsUUFBUTtBQUNYLFNBQUssTUFBTSw4QkFBOEIsZUFBZTtBQUFBLEVBQzFEO0FBRUEsU0FBTztBQUFBLElBQ0wsT0FBTyxNQUFNLFFBQVEsT0FBTyxLQUFLLElBQUssT0FBTyxRQUFnQixDQUFDO0FBQUEsSUFDOUQsV0FBVyxPQUFPLGFBQWE7QUFBQSxFQUNqQztBQUNGOzs7QUN5Rk8sU0FBUyxZQUFZLE1BQWMsSUFBZ0I7QUFDeEQsU0FBTyxHQUFHLElBQUksSUFBSSxFQUFFO0FBQ3RCOzs7QUNsS08sU0FBUyxRQUFRLEtBQWM7QUFDcEMsU0FBTyxZQUFZO0FBQUEsSUFDakI7QUFBQSxJQUNBLE9BQU87QUFBQSxJQUNQLElBQUksWUFBWSxVQUFVLElBQUksS0FBSyxRQUFRO0FBQUEsSUFDM0MsVUFBVSxTQUFTLElBQUksS0FBSyxRQUFRO0FBQUEsSUFDcEMsY0FBYztBQUFBLEVBQ2hCLENBQUM7QUFDSDtBQUVPLFNBQVMsU0FBUyxLQUE2QjtBQUNwRCxRQUFNLEVBQUUsTUFBTSxJQUFJLGFBQTBCLEdBQUc7QUFDL0MsTUFBSSxNQUFNLGNBQWM7QUFDeEIsU0FBTztBQUNUOyIsCiAgIm5hbWVzIjogW10KfQo=
