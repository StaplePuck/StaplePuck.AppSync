// appsync/resolvers/dynamo.ts
import { util } from "@aws-appsync/utils";
function putItem({
  pk,
  sk,
  values,
  condition
}) {
  return {
    operation: "PutItem",
    key: util.dynamodb.toMapValues({ PK: pk, SK: sk }),
    attributeValues: util.dynamodb.toMapValues(values),
    condition
  };
}

// appsync/resolvers/Mutation/createPlayer.ts
function request(ctx) {
  const { id, seasonId, ...values } = ctx.arguments.input;
  return putItem({
    table: ctx.env.TableName,
    pk: `SEASON#${seasonId}`,
    sk: `PLAYER#${id}`,
    values: {
      ...values,
      id,
      seasonId,
      type: "PLAYER",
      GSI1PK: `SEASON#${seasonId}`,
      GSI1SK: `PLAYER#${id}`
    }
  });
}
function response(ctx) {
  return ctx.result;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL011dGF0aW9uL2NyZWF0ZVBsYXllci50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFTLFlBQXFCO0FBMEl2QixTQUFTLFFBQVE7QUFBQSxFQUN0QjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUNGLEdBQXdDO0FBQ3RDLFNBQU87QUFBQSxJQUNMLFdBQVc7QUFBQSxJQUNYLEtBQUssS0FBSyxTQUFTLFlBQVksRUFBRSxJQUFJLElBQUksSUFBSSxHQUFHLENBQUM7QUFBQSxJQUNqRCxpQkFBaUIsS0FBSyxTQUFTLFlBQVksTUFBTTtBQUFBLElBQ2pEO0FBQUEsRUFDRjtBQUNGOzs7QUNuSk8sU0FBUyxRQUFRLEtBQWM7QUFDcEMsUUFBTSxFQUFFLElBQUksVUFBVSxHQUFHLE9BQU8sSUFBSSxJQUFJLFVBQVU7QUFFbEQsU0FBTyxRQUFRO0FBQUEsSUFDYixPQUFPLElBQUksSUFBSTtBQUFBLElBQ2YsSUFBSSxVQUFVLFFBQVE7QUFBQSxJQUN0QixJQUFJLFVBQVUsRUFBRTtBQUFBLElBQ2hCLFFBQVE7QUFBQSxNQUNOLEdBQUc7QUFBQSxNQUNIO0FBQUEsTUFDQTtBQUFBLE1BQ0EsTUFBTTtBQUFBLE1BQ04sUUFBUSxVQUFVLFFBQVE7QUFBQSxNQUMxQixRQUFRLFVBQVUsRUFBRTtBQUFBLElBQ3RCO0FBQUEsRUFDRixDQUFDO0FBQ0g7QUFFTyxTQUFTLFNBQVMsS0FBYztBQUNyQyxTQUFPLElBQUk7QUFDYjsiLAogICJuYW1lcyI6IFtdCn0K
