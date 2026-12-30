// appsync/resolvers/Query/getLeagueTeamsLineups.ts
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

// appsync/resolvers/Query/getLeagueTeamsLineups.ts
function request(ctx) {
  const { league } = ctx.stash;
  if (!league || !league.id) {
    util2.error("league not found in stash", "InternalError");
  }
  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: gsi2PKLeague(league.id),
    skPrefix: "PLAYERSCORE#",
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvZ2V0TGVhZ3VlVGVhbXNMaW5ldXBzLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL2R5bmFtby50cyIsICIuLi8uLi8uLi9hcHBzeW5jL3Jlc29sdmVycy91dGlscy50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFrQixRQUFBQSxhQUFZOzs7QUNBOUIsU0FBUyxZQUFxQjtBQTZCdkIsU0FBUyxZQUFZO0FBQUEsRUFDMUI7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBLGVBQWU7QUFDakIsR0FBMEM7QUFDeEMsUUFBTSxRQUFRLElBQUksS0FBSyxTQUFTO0FBRWhDLFFBQU0sTUFBMEI7QUFBQSxJQUM5QixXQUFXO0FBQUEsSUFDWCxPQUFPO0FBQUEsTUFDTCxZQUFZO0FBQUEsTUFDWixrQkFBa0IsRUFBRSxPQUFPLEdBQUc7QUFBQSxJQUNoQztBQUFBLElBQ0E7QUFBQSxJQUNBLFdBQVcsSUFBSSxLQUFLO0FBQUEsRUFDdEI7QUFFQSxNQUFJLE9BQU87QUFDVCxRQUFJLFFBQVE7QUFBQSxFQUNkO0FBRUEsTUFBSSxVQUFVO0FBQ1osUUFBSSxNQUFNLGNBQWM7QUFDeEIsUUFBSSxNQUFNLGlCQUFpQixLQUFLLElBQUk7QUFBQSxFQUN0QztBQUVBLFNBQU87QUFDVDtBQUtPLFNBQVMsYUFDZCxLQUMwQztBQUMxQyxRQUFNLFNBQVMsSUFBSSxNQUFNO0FBRXpCLE1BQUksQ0FBQyxRQUFRO0FBQ1gsU0FBSyxNQUFNLDhCQUE4QixlQUFlO0FBQUEsRUFDMUQ7QUFFQSxTQUFPO0FBQUEsSUFDTCxPQUFPLE1BQU0sUUFBUSxPQUFPLEtBQUssSUFBSyxPQUFPLFFBQWdCLENBQUM7QUFBQSxJQUM5RCxXQUFXLE9BQU8sYUFBYTtBQUFBLEVBQ2pDO0FBQ0Y7OztBQ3FFTyxTQUFTLGFBQWEsVUFBc0I7QUFDakQsU0FBTyxVQUFVLFFBQVE7QUFDM0I7OztBRjNJTyxTQUFTLFFBQVEsS0FBYztBQUNwQyxRQUFNLEVBQUUsT0FBTyxJQUFJLElBQUk7QUFFdkIsTUFBSSxDQUFDLFVBQVUsQ0FBQyxPQUFPLElBQUk7QUFDekIsSUFBQUMsTUFBSyxNQUFNLDZCQUE2QixlQUFlO0FBQUEsRUFDekQ7QUFFQSxTQUFPLFlBQVk7QUFBQSxJQUNqQjtBQUFBLElBQ0EsT0FBTztBQUFBLElBQ1AsSUFBSSxhQUFhLE9BQU8sRUFBRTtBQUFBLElBQzFCLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNoQixDQUFDO0FBQ0g7QUFFTyxTQUFTLFNBQVMsS0FBNkI7QUFDcEQsTUFBSSxJQUFJLE9BQU87QUFDYixJQUFBQSxNQUFLLE1BQU0sSUFBSSxNQUFNLFNBQVMsSUFBSSxNQUFNLElBQUk7QUFBQSxFQUM5QztBQUVBLFFBQU0sRUFBRSxNQUFNLElBQUksYUFBMEIsR0FBRztBQUUvQyxNQUFJLE1BQU0sY0FBYztBQUV4QixTQUFPO0FBQ1Q7IiwKICAibmFtZXMiOiBbInV0aWwiLCAidXRpbCJdCn0K
