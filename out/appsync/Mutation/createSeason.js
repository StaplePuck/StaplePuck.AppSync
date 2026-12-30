// appsync/resolvers/Mutation/createSeason.ts
import { util as util2 } from "@aws-appsync/utils";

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

// appsync/resolvers/Mutation/createSeason.ts
function request(ctx) {
  let { id, ...values } = ctx.arguments.input;
  if (!id) id = util2.autoId();
  const PK = `SEASON#${id}`;
  return putItem({
    table: ctx.env.TableName,
    pk: PK,
    sk: PK,
    values: {
      ...values,
      PK,
      SK: PK,
      id,
      type: "SEASON",
      GSI1PK: PK,
      GSI1SK: PK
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vY3JlYXRlU2Vhc29uLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL2R5bmFtby50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFrQixRQUFBQSxhQUFZOzs7QUNBOUIsU0FBUyxZQUFxQjtBQTBJdkIsU0FBUyxRQUFRO0FBQUEsRUFDdEI7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFDRixHQUF3QztBQUN0QyxTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxLQUFLLEtBQUssU0FBUyxZQUFZLEVBQUUsSUFBSSxJQUFJLElBQUksR0FBRyxDQUFDO0FBQUEsSUFDakQsaUJBQWlCLEtBQUssU0FBUyxZQUFZLE1BQU07QUFBQSxJQUNqRDtBQUFBLEVBQ0Y7QUFDRjs7O0FEbkpPLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLE1BQUksRUFBRSxJQUFJLEdBQUcsT0FBTyxJQUFJLElBQUksVUFBVTtBQUN0QyxNQUFJLENBQUMsR0FBSSxNQUFLQyxNQUFLLE9BQU87QUFFMUIsUUFBTSxLQUFLLFVBQVUsRUFBRTtBQUV2QixTQUFPLFFBQVE7QUFBQSxJQUNiLE9BQU8sSUFBSSxJQUFJO0FBQUEsSUFDZixJQUFJO0FBQUEsSUFDSixJQUFJO0FBQUEsSUFDSixRQUFRO0FBQUEsTUFDTixHQUFHO0FBQUEsTUFDSDtBQUFBLE1BQ0EsSUFBSTtBQUFBLE1BQ0o7QUFBQSxNQUNBLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFFBQVE7QUFBQSxJQUNWO0FBQUEsRUFDRixDQUFDO0FBQ0g7QUFFTyxTQUFTLFNBQVMsS0FBYztBQUNyQyxTQUFPLElBQUk7QUFDYjsiLAogICJuYW1lcyI6IFsidXRpbCIsICJ1dGlsIl0KfQo=
