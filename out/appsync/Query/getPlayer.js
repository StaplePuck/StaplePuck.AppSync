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
function pkSeason(seasonId) {
  return `SEASON#${seasonId}`;
}
function skPlayer(playerId) {
  return `PLAYER#${playerId}`;
}

// appsync/resolvers/Query/getPlayer.ts
function request(ctx) {
  return getItem({
    table: ctx.env.TableName,
    pk: pkSeason(ctx.arguments.seasonId),
    sk: skPlayer(ctx.arguments.playerId)
  });
}
function response(ctx) {
  const player = safeGetItem(ctx);
  ctx.stash.player = player;
  return player;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL3V0aWxzLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL1F1ZXJ5L2dldFBsYXllci50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFTLFlBQXFCO0FBZ0d2QixTQUFTLFFBQVEsRUFBRSxJQUFJLEdBQUcsR0FBd0M7QUFDdkUsU0FBTztBQUFBLElBQ0wsV0FBVztBQUFBLElBQ1gsS0FBSyxFQUFFLElBQUksSUFBSSxJQUFJLEdBQUc7QUFBQSxFQUN4QjtBQUNGO0FBS08sU0FBUyxZQUFxQixLQUFpQjtBQUNwRCxRQUFNLFNBQVMsSUFBSSxNQUFNO0FBRXpCLE1BQUksQ0FBQyxRQUFRO0FBQ1gsU0FBSyxNQUFNLDhCQUE4QixlQUFlO0FBQUEsRUFDMUQ7QUFFQSxTQUFPO0FBQ1Q7OztBQ3JHTyxTQUFTLFNBQVMsVUFBc0I7QUFDN0MsU0FBTyxVQUFVLFFBQVE7QUFDM0I7QUEwQk8sU0FBUyxTQUFTLFVBQXNCO0FBQzdDLFNBQU8sVUFBVSxRQUFRO0FBQzNCOzs7QUN0Q08sU0FBUyxRQUFRLEtBQWM7QUFDcEMsU0FBTyxRQUFRO0FBQUEsSUFDYixPQUFPLElBQUksSUFBSTtBQUFBLElBQ2YsSUFBSSxTQUFTLElBQUksVUFBVSxRQUFRO0FBQUEsSUFDbkMsSUFBSSxTQUFTLElBQUksVUFBVSxRQUFRO0FBQUEsRUFDckMsQ0FBQztBQUNIO0FBRU8sU0FBUyxTQUFTLEtBQXNCO0FBQzdDLFFBQU0sU0FBUyxZQUFvQixHQUFHO0FBQ3RDLE1BQUksTUFBTSxTQUFTO0FBQ25CLFNBQU87QUFDVDsiLAogICJuYW1lcyI6IFtdCn0K
