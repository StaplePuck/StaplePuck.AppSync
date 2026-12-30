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
function skSeason(seasonId) {
  return `SEASON#${seasonId}`;
}

// appsync/resolvers/Query/season.ts
function request(ctx) {
  return getItem({
    table: ctx.env.TableName,
    pk: pkSeason(ctx.args.seasonId),
    sk: skSeason(ctx.args.seasonId)
  });
}
function response(ctx) {
  return safeGetItem(ctx);
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL3V0aWxzLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL1F1ZXJ5L3NlYXNvbi50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFTLFlBQXFCO0FBZ0d2QixTQUFTLFFBQVEsRUFBRSxJQUFJLEdBQUcsR0FBd0M7QUFDdkUsU0FBTztBQUFBLElBQ0wsV0FBVztBQUFBLElBQ1gsS0FBSyxFQUFFLElBQUksSUFBSSxJQUFJLEdBQUc7QUFBQSxFQUN4QjtBQUNGO0FBS08sU0FBUyxZQUFxQixLQUFpQjtBQUNwRCxRQUFNLFNBQVMsSUFBSSxNQUFNO0FBRXpCLE1BQUksQ0FBQyxRQUFRO0FBQ1gsU0FBSyxNQUFNLDhCQUE4QixlQUFlO0FBQUEsRUFDMUQ7QUFFQSxTQUFPO0FBQ1Q7OztBQ3JHTyxTQUFTLFNBQVMsVUFBc0I7QUFDN0MsU0FBTyxVQUFVLFFBQVE7QUFDM0I7QUFFTyxTQUFTLFNBQVMsVUFBc0I7QUFDN0MsU0FBTyxVQUFVLFFBQVE7QUFDM0I7OztBQ2RPLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLFNBQU8sUUFBUTtBQUFBLElBQ2IsT0FBTyxJQUFJLElBQUk7QUFBQSxJQUNmLElBQUksU0FBUyxJQUFJLEtBQUssUUFBUTtBQUFBLElBQzlCLElBQUksU0FBUyxJQUFJLEtBQUssUUFBUTtBQUFBLEVBQ2hDLENBQUM7QUFDSDtBQUVPLFNBQVMsU0FBUyxLQUFzQjtBQUM3QyxTQUFPLFlBQW9CLEdBQUc7QUFDaEM7IiwKICAibmFtZXMiOiBbXQp9Cg==
