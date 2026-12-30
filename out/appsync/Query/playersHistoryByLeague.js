// appsync/resolvers/Query/playersHistoryByLeague.ts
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
function pkLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}

// appsync/resolvers/Query/playersHistoryByLeague.ts
function request(ctx) {
  const { leagueId } = ctx.args;
  if (!leagueId) {
    util2.error("leagueId is required", "BadRequest");
  }
  return queryDynamo({
    ctx,
    pk: pkLeague(leagueId),
    skPrefix: "#PHISTORY#",
    limitDefault: 200
  });
}
function response(ctx) {
  if (ctx.error) {
    util2.error(ctx.error.message, ctx.error.type);
  }
  const { items } = safeResponse(ctx);
  return items;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvcGxheWVyc0hpc3RvcnlCeUxlYWd1ZS50cyIsICIuLi8uLi8uLi9hcHBzeW5jL3Jlc29sdmVycy9keW5hbW8udHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvdXRpbHMudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBa0IsUUFBQUEsYUFBWTs7O0FDQTlCLFNBQVMsWUFBcUI7QUE2QnZCLFNBQVMsWUFBWTtBQUFBLEVBQzFCO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQSxlQUFlO0FBQ2pCLEdBQTBDO0FBQ3hDLFFBQU0sUUFBUSxJQUFJLEtBQUssU0FBUztBQUVoQyxRQUFNLE1BQTBCO0FBQUEsSUFDOUIsV0FBVztBQUFBLElBQ1gsT0FBTztBQUFBLE1BQ0wsWUFBWTtBQUFBLE1BQ1osa0JBQWtCLEVBQUUsT0FBTyxHQUFHO0FBQUEsSUFDaEM7QUFBQSxJQUNBO0FBQUEsSUFDQSxXQUFXLElBQUksS0FBSztBQUFBLEVBQ3RCO0FBRUEsTUFBSSxPQUFPO0FBQ1QsUUFBSSxRQUFRO0FBQUEsRUFDZDtBQUVBLE1BQUksVUFBVTtBQUNaLFFBQUksTUFBTSxjQUFjO0FBQ3hCLFFBQUksTUFBTSxpQkFBaUIsS0FBSyxJQUFJO0FBQUEsRUFDdEM7QUFFQSxTQUFPO0FBQ1Q7QUFLTyxTQUFTLGFBQ2QsS0FDMEM7QUFDMUMsUUFBTSxTQUFTLElBQUksTUFBTTtBQUV6QixNQUFJLENBQUMsUUFBUTtBQUNYLFNBQUssTUFBTSw4QkFBOEIsZUFBZTtBQUFBLEVBQzFEO0FBRUEsU0FBTztBQUFBLElBQ0wsT0FBTyxNQUFNLFFBQVEsT0FBTyxLQUFLLElBQUssT0FBTyxRQUFnQixDQUFDO0FBQUEsSUFDOUQsV0FBVyxPQUFPLGFBQWE7QUFBQSxFQUNqQztBQUNGOzs7QUN2RE8sU0FBUyxTQUFTLFVBQXNCO0FBQzdDLFNBQU8sVUFBVSxRQUFRO0FBQzNCOzs7QUZkTyxTQUFTLFFBQVEsS0FBYztBQUNwQyxRQUFNLEVBQUUsU0FBUyxJQUFJLElBQUk7QUFFekIsTUFBSSxDQUFDLFVBQVU7QUFDYixJQUFBQyxNQUFLLE1BQU0sd0JBQXdCLFlBQVk7QUFBQSxFQUNqRDtBQUVBLFNBQU8sWUFBWTtBQUFBLElBQ2pCO0FBQUEsSUFDQSxJQUFJLFNBQVMsUUFBUTtBQUFBLElBQ3JCLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNoQixDQUFDO0FBQ0g7QUFFTyxTQUFTLFNBQVMsS0FBK0I7QUFDdEQsTUFBSSxJQUFJLE9BQU87QUFDYixJQUFBQSxNQUFLLE1BQU0sSUFBSSxNQUFNLFNBQVMsSUFBSSxNQUFNLElBQUk7QUFBQSxFQUM5QztBQUVBLFFBQU0sRUFBRSxNQUFNLElBQUksYUFBNEIsR0FBRztBQUVqRCxTQUFPO0FBQ1Q7IiwKICAibmFtZXMiOiBbInV0aWwiLCAidXRpbCJdCn0K
