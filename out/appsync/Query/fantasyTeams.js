// appsync/resolvers/Query/fantasyTeams.ts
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

// appsync/resolvers/Query/fantasyTeams.ts
function request(ctx) {
  const { leagueId } = ctx.args;
  if (!leagueId) {
    util2.error("leagueId is required", "BadRequest");
  }
  return queryDynamo({
    ctx,
    index: "GSI2",
    pk: gsi2PKLeague(leagueId),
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvZmFudGFzeVRlYW1zLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL2R5bmFtby50cyIsICIuLi8uLi8uLi9hcHBzeW5jL3Jlc29sdmVycy91dGlscy50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFrQixRQUFBQSxhQUFZOzs7QUNBOUIsU0FBUyxZQUFxQjtBQTZCdkIsU0FBUyxZQUFZO0FBQUEsRUFDMUI7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBLGVBQWU7QUFDakIsR0FBMEM7QUFDeEMsUUFBTSxRQUFRLElBQUksS0FBSyxTQUFTO0FBRWhDLFFBQU0sTUFBMEI7QUFBQSxJQUM5QixXQUFXO0FBQUEsSUFDWCxPQUFPO0FBQUEsTUFDTCxZQUFZO0FBQUEsTUFDWixrQkFBa0IsRUFBRSxPQUFPLEdBQUc7QUFBQSxJQUNoQztBQUFBLElBQ0E7QUFBQSxJQUNBLFdBQVcsSUFBSSxLQUFLO0FBQUEsRUFDdEI7QUFFQSxNQUFJLE9BQU87QUFDVCxRQUFJLFFBQVE7QUFBQSxFQUNkO0FBRUEsTUFBSSxVQUFVO0FBQ1osUUFBSSxNQUFNLGNBQWM7QUFDeEIsUUFBSSxNQUFNLGlCQUFpQixLQUFLLElBQUk7QUFBQSxFQUN0QztBQUVBLFNBQU87QUFDVDtBQUtPLFNBQVMsYUFDZCxLQUMwQztBQUMxQyxRQUFNLFNBQVMsSUFBSSxNQUFNO0FBRXpCLE1BQUksQ0FBQyxRQUFRO0FBQ1gsU0FBSyxNQUFNLDhCQUE4QixlQUFlO0FBQUEsRUFDMUQ7QUFFQSxTQUFPO0FBQUEsSUFDTCxPQUFPLE1BQU0sUUFBUSxPQUFPLEtBQUssSUFBSyxPQUFPLFFBQWdCLENBQUM7QUFBQSxJQUM5RCxXQUFXLE9BQU8sYUFBYTtBQUFBLEVBQ2pDO0FBQ0Y7OztBQ3FFTyxTQUFTLGFBQWEsVUFBc0I7QUFDakQsU0FBTyxVQUFVLFFBQVE7QUFDM0I7OztBRjNJTyxTQUFTLFFBQVEsS0FBYztBQUNwQyxRQUFNLEVBQUUsU0FBUyxJQUFJLElBQUk7QUFFekIsTUFBSSxDQUFDLFVBQVU7QUFDYixJQUFBQyxNQUFLLE1BQU0sd0JBQXdCLFlBQVk7QUFBQSxFQUNqRDtBQUVBLFNBQU8sWUFBWTtBQUFBLElBQ2pCO0FBQUEsSUFDQSxPQUFPO0FBQUEsSUFDUCxJQUFJLGFBQWEsUUFBUTtBQUFBLElBQ3pCLFVBQVU7QUFBQSxJQUNWLGNBQWM7QUFBQSxFQUNoQixDQUFDO0FBQ0g7QUFFTyxTQUFTLFNBQVMsS0FBcUM7QUFDNUQsU0FBTyxhQUEwQixHQUFHO0FBQ3RDOyIsCiAgIm5hbWVzIjogWyJ1dGlsIiwgInV0aWwiXQp9Cg==
