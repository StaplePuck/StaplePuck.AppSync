// appsync/resolvers/Query/league.ts
import { util as util2 } from "@aws-appsync/utils";

// appsync/resolvers/dynamo.ts
import { util } from "@aws-appsync/utils";
function getItem({ pk, sk }) {
  return {
    operation: "GetItem",
    key: { PK: pk, SK: sk }
  };
}
function safeGetItem(ctx) {
  const result = ctx.prev?.result;
  if (!result) {
    util.error("Empty result from DynamoDB", "InternalError");
  }
  return result;
}

// appsync/resolvers/utils.ts
function pkLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}
function skLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}

// appsync/resolvers/Query/league.ts
function request(ctx) {
  const { leagueId } = ctx.args;
  if (!leagueId) {
    util2.error("leagueId is required", "BadRequest");
  }
  const PK = pkLeague(leagueId);
  const SK = skLeague(leagueId);
  return getItem({
    table: ctx.env.TableName,
    pk: PK,
    sk: SK
  });
}
function response(ctx) {
  if (ctx.error) {
    util2.error(ctx.error.message, ctx.error.type);
  }
  const league = safeGetItem(ctx);
  if (!league) {
    util2.error("League not found", "NotFound");
  }
  return league;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvbGVhZ3VlLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL2R5bmFtby50cyIsICIuLi8uLi8uLi9hcHBzeW5jL3Jlc29sdmVycy91dGlscy50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFrQixRQUFBQSxhQUFZOzs7QUNBOUIsU0FBUyxZQUFxQjtBQWdHdkIsU0FBUyxRQUFRLEVBQUUsSUFBSSxHQUFHLEdBQXdDO0FBQ3ZFLFNBQU87QUFBQSxJQUNMLFdBQVc7QUFBQSxJQUNYLEtBQUssRUFBRSxJQUFJLElBQUksSUFBSSxHQUFHO0FBQUEsRUFDeEI7QUFDRjtBQUtPLFNBQVMsWUFBcUIsS0FBaUI7QUFDcEQsUUFBTSxTQUFTLElBQUksTUFBTTtBQUV6QixNQUFJLENBQUMsUUFBUTtBQUNYLFNBQUssTUFBTSw4QkFBOEIsZUFBZTtBQUFBLEVBQzFEO0FBRUEsU0FBTztBQUNUOzs7QUM3Rk8sU0FBUyxTQUFTLFVBQXNCO0FBQzdDLFNBQU8sVUFBVSxRQUFRO0FBQzNCO0FBRU8sU0FBUyxTQUFTLFVBQXNCO0FBQzdDLFNBQU8sVUFBVSxRQUFRO0FBQzNCOzs7QUZuQk8sU0FBUyxRQUFRLEtBQWM7QUFDcEMsUUFBTSxFQUFFLFNBQVMsSUFBSSxJQUFJO0FBRXpCLE1BQUksQ0FBQyxVQUFVO0FBQ2IsSUFBQUMsTUFBSyxNQUFNLHdCQUF3QixZQUFZO0FBQUEsRUFDakQ7QUFFQSxRQUFNLEtBQUssU0FBUyxRQUFRO0FBQzVCLFFBQU0sS0FBSyxTQUFTLFFBQVE7QUFFNUIsU0FBTyxRQUFRO0FBQUEsSUFDYixPQUFPLElBQUksSUFBSTtBQUFBLElBQ2YsSUFBSTtBQUFBLElBQ0osSUFBSTtBQUFBLEVBQ04sQ0FBQztBQUNIO0FBRU8sU0FBUyxTQUFTLEtBQXNCO0FBQzdDLE1BQUksSUFBSSxPQUFPO0FBQ2IsSUFBQUEsTUFBSyxNQUFNLElBQUksTUFBTSxTQUFTLElBQUksTUFBTSxJQUFJO0FBQUEsRUFDOUM7QUFFQSxRQUFNLFNBQVMsWUFBb0IsR0FBRztBQUV0QyxNQUFJLENBQUMsUUFBUTtBQUNYLElBQUFBLE1BQUssTUFBTSxvQkFBb0IsVUFBVTtBQUFBLEVBQzNDO0FBRUEsU0FBTztBQUNUOyIsCiAgIm5hbWVzIjogWyJ1dGlsIiwgInV0aWwiXQp9Cg==
