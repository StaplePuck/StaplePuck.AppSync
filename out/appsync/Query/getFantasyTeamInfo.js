// appsync/resolvers/Query/getFantasyTeamInfo.ts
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
function pkFantasyTeam(id) {
  return `FANTASYTEAM#${id}`;
}
function skFantasyTeam(id) {
  return `FANTASYTEAM#${id}`;
}

// appsync/resolvers/Query/getFantasyTeamInfo.ts
function request(ctx) {
  const { id } = ctx.arguments;
  if (!id) {
    util2.error("id is required", "BadRequest");
  }
  const PK = pkFantasyTeam(id);
  const SK = skFantasyTeam(id);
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
  const fantasyTeam = safeGetItem(ctx);
  if (!fantasyTeam) {
    util2.error("Fantasy team not found", "NotFound");
  }
  ctx.stash.fantasyTeam = fantasyTeam;
  ctx.stash.leagueId = fantasyTeam.league.id;
  return fantasyTeam;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvZ2V0RmFudGFzeVRlYW1JbmZvLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL2R5bmFtby50cyIsICIuLi8uLi8uLi9hcHBzeW5jL3Jlc29sdmVycy91dGlscy50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFrQixRQUFBQSxhQUFZOzs7QUNBOUIsU0FBUyxZQUFxQjtBQWdHdkIsU0FBUyxRQUFRLEVBQUUsSUFBSSxHQUFHLEdBQXdDO0FBQ3ZFLFNBQU87QUFBQSxJQUNMLFdBQVc7QUFBQSxJQUNYLEtBQUssRUFBRSxJQUFJLElBQUksSUFBSSxHQUFHO0FBQUEsRUFDeEI7QUFDRjtBQUtPLFNBQVMsWUFBcUIsS0FBaUI7QUFDcEQsUUFBTSxTQUFTLElBQUksTUFBTTtBQUV6QixNQUFJLENBQUMsUUFBUTtBQUNYLFNBQUssTUFBTSw4QkFBOEIsZUFBZTtBQUFBLEVBQzFEO0FBRUEsU0FBTztBQUNUOzs7QUNyRE8sU0FBUyxjQUFjLElBQWdCO0FBQzVDLFNBQU8sZUFBZSxFQUFFO0FBQzFCO0FBRU8sU0FBUyxjQUFjLElBQWdCO0FBQzVDLFNBQU8sZUFBZSxFQUFFO0FBQzFCOzs7QUYzRE8sU0FBUyxRQUFRLEtBQWM7QUFDcEMsUUFBTSxFQUFFLEdBQUcsSUFBSSxJQUFJO0FBRW5CLE1BQUksQ0FBQyxJQUFJO0FBQ1AsSUFBQUMsTUFBSyxNQUFNLGtCQUFrQixZQUFZO0FBQUEsRUFDM0M7QUFFQSxRQUFNLEtBQUssY0FBYyxFQUFFO0FBQzNCLFFBQU0sS0FBSyxjQUFjLEVBQUU7QUFFM0IsU0FBTyxRQUFRO0FBQUEsSUFDYixPQUFPLElBQUksSUFBSTtBQUFBLElBQ2YsSUFBSTtBQUFBLElBQ0osSUFBSTtBQUFBLEVBQ04sQ0FBQztBQUNIO0FBRU8sU0FBUyxTQUFTLEtBQTJCO0FBQ2xELE1BQUksSUFBSSxPQUFPO0FBQ2IsSUFBQUEsTUFBSyxNQUFNLElBQUksTUFBTSxTQUFTLElBQUksTUFBTSxJQUFJO0FBQUEsRUFDOUM7QUFFQSxRQUFNLGNBQWMsWUFBeUIsR0FBRztBQUVoRCxNQUFJLENBQUMsYUFBYTtBQUNoQixJQUFBQSxNQUFLLE1BQU0sMEJBQTBCLFVBQVU7QUFBQSxFQUNqRDtBQUdBLE1BQUksTUFBTSxjQUFjO0FBQ3hCLE1BQUksTUFBTSxXQUFXLFlBQVksT0FBTztBQUV4QyxTQUFPO0FBQ1Q7IiwKICAibmFtZXMiOiBbInV0aWwiLCAidXRpbCJdCn0K
