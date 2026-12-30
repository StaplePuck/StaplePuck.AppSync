// appsync/resolvers/Query/fantasyTeam.ts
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
function pkFantasyTeam(id) {
  return `FANTASYTEAM#${id}`;
}

// appsync/resolvers/Query/fantasyTeam.ts
function request(ctx) {
  const { id } = ctx.arguments;
  if (!id) {
    util2.error("id is required", "BadRequest");
  }
  return queryDynamo({
    ctx,
    pk: pkFantasyTeam(id),
    limitDefault: 100
  });
}
function response(ctx) {
  if (ctx.error) {
    util2.error(ctx.error.message, ctx.error.type);
  }
  const { items } = safeResponse(ctx);
  let team = null;
  const fantasyTeamPlayers = [];
  for (const item of items) {
    if (item.type === "FANTASYTEAM") {
      team = item;
    } else if (item.type === "FANTASYTEAMPLAYER") {
      fantasyTeamPlayers.push(item);
    }
  }
  if (!team) {
    util2.error("Fantasy team not found", "NotFound");
  }
  const league = ctx.stash.league;
  const user = ctx.stash.user;
  const commissioners = league.commissioners;
  const isGM = team.gm.id === user.id;
  const isCommissioner = commissioners.some((c) => c.id === user.id);
  if (league.isLocked && !isGM && !isCommissioner) {
    util2.unauthorized();
  }
  return {
    ...team,
    fantasyTeamPlayers
  };
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvZmFudGFzeVRlYW0udHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL3V0aWxzLnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQWtCLFFBQUFBLGFBQVk7OztBQ0E5QixTQUFTLFlBQXFCO0FBNkJ2QixTQUFTLFlBQVk7QUFBQSxFQUMxQjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0EsZUFBZTtBQUNqQixHQUEwQztBQUN4QyxRQUFNLFFBQVEsSUFBSSxLQUFLLFNBQVM7QUFFaEMsUUFBTSxNQUEwQjtBQUFBLElBQzlCLFdBQVc7QUFBQSxJQUNYLE9BQU87QUFBQSxNQUNMLFlBQVk7QUFBQSxNQUNaLGtCQUFrQixFQUFFLE9BQU8sR0FBRztBQUFBLElBQ2hDO0FBQUEsSUFDQTtBQUFBLElBQ0EsV0FBVyxJQUFJLEtBQUs7QUFBQSxFQUN0QjtBQUVBLE1BQUksT0FBTztBQUNULFFBQUksUUFBUTtBQUFBLEVBQ2Q7QUFFQSxNQUFJLFVBQVU7QUFDWixRQUFJLE1BQU0sY0FBYztBQUN4QixRQUFJLE1BQU0saUJBQWlCLEtBQUssSUFBSTtBQUFBLEVBQ3RDO0FBRUEsU0FBTztBQUNUO0FBS08sU0FBUyxhQUNkLEtBQzBDO0FBQzFDLFFBQU0sU0FBUyxJQUFJLE1BQU07QUFFekIsTUFBSSxDQUFDLFFBQVE7QUFDWCxTQUFLLE1BQU0sOEJBQThCLGVBQWU7QUFBQSxFQUMxRDtBQUVBLFNBQU87QUFBQSxJQUNMLE9BQU8sTUFBTSxRQUFRLE9BQU8sS0FBSyxJQUFLLE9BQU8sUUFBZ0IsQ0FBQztBQUFBLElBQzlELFdBQVcsT0FBTyxhQUFhO0FBQUEsRUFDakM7QUFDRjs7O0FDZk8sU0FBUyxjQUFjLElBQWdCO0FBQzVDLFNBQU8sZUFBZSxFQUFFO0FBQzFCOzs7QUZsRE8sU0FBUyxRQUFRLEtBQWM7QUFDcEMsUUFBTSxFQUFFLEdBQUcsSUFBSSxJQUFJO0FBRW5CLE1BQUksQ0FBQyxJQUFJO0FBQ1AsSUFBQUMsTUFBSyxNQUFNLGtCQUFrQixZQUFZO0FBQUEsRUFDM0M7QUFFQSxTQUFPLFlBQVk7QUFBQSxJQUNqQjtBQUFBLElBQ0EsSUFBSSxjQUFjLEVBQUU7QUFBQSxJQUNwQixjQUFjO0FBQUEsRUFDaEIsQ0FBQztBQUNIO0FBRU8sU0FBUyxTQUNkLEtBQzJEO0FBQzNELE1BQUksSUFBSSxPQUFPO0FBQ2IsSUFBQUEsTUFBSyxNQUFNLElBQUksTUFBTSxTQUFTLElBQUksTUFBTSxJQUFJO0FBQUEsRUFDOUM7QUFFQSxRQUFNLEVBQUUsTUFBTSxJQUFJLGFBQWtCLEdBQUc7QUFFdkMsTUFBSSxPQUEyQjtBQUMvQixRQUFNLHFCQUEwQyxDQUFDO0FBRWpELGFBQVcsUUFBUSxPQUFPO0FBQ3hCLFFBQUksS0FBSyxTQUFTLGVBQWU7QUFDL0IsYUFBTztBQUFBLElBQ1QsV0FBVyxLQUFLLFNBQVMscUJBQXFCO0FBQzVDLHlCQUFtQixLQUFLLElBQXlCO0FBQUEsSUFDbkQ7QUFBQSxFQUNGO0FBRUEsTUFBSSxDQUFDLE1BQU07QUFDVCxJQUFBQSxNQUFLLE1BQU0sMEJBQTBCLFVBQVU7QUFBQSxFQUNqRDtBQUVBLFFBQU0sU0FBUyxJQUFJLE1BQU07QUFDekIsUUFBTSxPQUFPLElBQUksTUFBTTtBQUV2QixRQUFNLGdCQUFnQixPQUFPO0FBRTdCLFFBQU0sT0FBTyxLQUFLLEdBQUcsT0FBTyxLQUFLO0FBQ2pDLFFBQU0saUJBQWlCLGNBQWMsS0FBSyxPQUFLLEVBQUUsT0FBTyxLQUFLLEVBQUU7QUFFL0QsTUFBSSxPQUFPLFlBQVksQ0FBQyxRQUFRLENBQUMsZ0JBQWdCO0FBQy9DLElBQUFBLE1BQUssYUFBYTtBQUFBLEVBQ3BCO0FBRUEsU0FBTztBQUFBLElBQ0wsR0FBRztBQUFBLElBQ0g7QUFBQSxFQUNGO0FBQ0Y7IiwKICAibmFtZXMiOiBbInV0aWwiLCAidXRpbCJdCn0K
