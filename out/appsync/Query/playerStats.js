// appsync/resolvers/Query/playerStats.ts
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
function pkSeason(seasonId) {
  return `SEASON#${seasonId}`;
}

// appsync/resolvers/Query/playerStats.ts
function request(ctx) {
  const { seasonId } = ctx.args;
  if (!seasonId) {
    util2.error("seasonId is required", "BadRequest");
  }
  return queryDynamo({
    ctx,
    pk: pkSeason(seasonId),
    skPrefix: "PLAYER#",
    limitDefault: 200
  });
}
function response(ctx) {
  if (ctx.error) {
    util2.error(ctx.error.message, ctx.error.type);
  }
  const { items } = safeResponse(ctx);
  ctx.stash.leagueTeams = items;
  return items;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvcGxheWVyU3RhdHMudHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL3V0aWxzLnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQWtCLFFBQUFBLGFBQVk7OztBQ0E5QixTQUFTLFlBQXFCO0FBNkJ2QixTQUFTLFlBQVk7QUFBQSxFQUMxQjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0EsZUFBZTtBQUNqQixHQUEwQztBQUN4QyxRQUFNLFFBQVEsSUFBSSxLQUFLLFNBQVM7QUFFaEMsUUFBTSxNQUEwQjtBQUFBLElBQzlCLFdBQVc7QUFBQSxJQUNYLE9BQU87QUFBQSxNQUNMLFlBQVk7QUFBQSxNQUNaLGtCQUFrQixFQUFFLE9BQU8sR0FBRztBQUFBLElBQ2hDO0FBQUEsSUFDQTtBQUFBLElBQ0EsV0FBVyxJQUFJLEtBQUs7QUFBQSxFQUN0QjtBQUVBLE1BQUksT0FBTztBQUNULFFBQUksUUFBUTtBQUFBLEVBQ2Q7QUFFQSxNQUFJLFVBQVU7QUFDWixRQUFJLE1BQU0sY0FBYztBQUN4QixRQUFJLE1BQU0saUJBQWlCLEtBQUssSUFBSTtBQUFBLEVBQ3RDO0FBRUEsU0FBTztBQUNUO0FBS08sU0FBUyxhQUNkLEtBQzBDO0FBQzFDLFFBQU0sU0FBUyxJQUFJLE1BQU07QUFFekIsTUFBSSxDQUFDLFFBQVE7QUFDWCxTQUFLLE1BQU0sOEJBQThCLGVBQWU7QUFBQSxFQUMxRDtBQUVBLFNBQU87QUFBQSxJQUNMLE9BQU8sTUFBTSxRQUFRLE9BQU8sS0FBSyxJQUFLLE9BQU8sUUFBZ0IsQ0FBQztBQUFBLElBQzlELFdBQVcsT0FBTyxhQUFhO0FBQUEsRUFDakM7QUFDRjs7O0FDL0RPLFNBQVMsU0FBUyxVQUFzQjtBQUM3QyxTQUFPLFVBQVUsUUFBUTtBQUMzQjs7O0FGUE8sU0FBUyxRQUFRLEtBQWM7QUFDcEMsUUFBTSxFQUFFLFNBQVMsSUFBSSxJQUFJO0FBRXpCLE1BQUksQ0FBQyxVQUFVO0FBQ2IsSUFBQUMsTUFBSyxNQUFNLHdCQUF3QixZQUFZO0FBQUEsRUFDakQ7QUFFQSxTQUFPLFlBQVk7QUFBQSxJQUNqQjtBQUFBLElBQ0EsSUFBSSxTQUFTLFFBQVE7QUFBQSxJQUNyQixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsRUFDaEIsQ0FBQztBQUNIO0FBRU8sU0FBUyxTQUFTLEtBQXVDO0FBQzlELE1BQUksSUFBSSxPQUFPO0FBQ2IsSUFBQUEsTUFBSyxNQUFNLElBQUksTUFBTSxTQUFTLElBQUksTUFBTSxJQUFJO0FBQUEsRUFDOUM7QUFFQSxRQUFNLEVBQUUsTUFBTSxJQUFJLGFBQW9DLEdBQUc7QUFHekQsTUFBSSxNQUFNLGNBQWM7QUFFeEIsU0FBTztBQUNUOyIsCiAgIm5hbWVzIjogWyJ1dGlsIiwgInV0aWwiXQp9Cg==
