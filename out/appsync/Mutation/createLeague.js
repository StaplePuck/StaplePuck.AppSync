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

// appsync/resolvers/Mutation/createLeague.ts
function request(ctx) {
  const { id, ...values } = ctx.arguments.input;
  return putItem({
    table: ctx.env.TableName,
    pk: `LEAGUE#${id}`,
    sk: `LEAGUE#${id}`,
    values: {
      ...values,
      id,
      type: "LEAGUE",
      GSI2PK: `LEAGUE#${id}`,
      GSI2SK: `LEAGUE#${id}`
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL011dGF0aW9uL2NyZWF0ZUxlYWd1ZS50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFTLFlBQXFCO0FBMEl2QixTQUFTLFFBQVE7QUFBQSxFQUN0QjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUNGLEdBQXdDO0FBQ3RDLFNBQU87QUFBQSxJQUNMLFdBQVc7QUFBQSxJQUNYLEtBQUssS0FBSyxTQUFTLFlBQVksRUFBRSxJQUFJLElBQUksSUFBSSxHQUFHLENBQUM7QUFBQSxJQUNqRCxpQkFBaUIsS0FBSyxTQUFTLFlBQVksTUFBTTtBQUFBLElBQ2pEO0FBQUEsRUFDRjtBQUNGOzs7QUNuSk8sU0FBUyxRQUFRLEtBQWM7QUFDcEMsUUFBTSxFQUFFLElBQUksR0FBRyxPQUFPLElBQUksSUFBSSxVQUFVO0FBRXhDLFNBQU8sUUFBUTtBQUFBLElBQ2IsT0FBTyxJQUFJLElBQUk7QUFBQSxJQUNmLElBQUksVUFBVSxFQUFFO0FBQUEsSUFDaEIsSUFBSSxVQUFVLEVBQUU7QUFBQSxJQUNoQixRQUFRO0FBQUEsTUFDTixHQUFHO0FBQUEsTUFDSDtBQUFBLE1BQ0EsTUFBTTtBQUFBLE1BQ04sUUFBUSxVQUFVLEVBQUU7QUFBQSxNQUNwQixRQUFRLFVBQVUsRUFBRTtBQUFBLElBQ3RCO0FBQUEsRUFDRixDQUFDO0FBQ0g7QUFFTyxTQUFTLFNBQVMsS0FBYztBQUNyQyxTQUFPLElBQUk7QUFDYjsiLAogICJuYW1lcyI6IFtdCn0K
