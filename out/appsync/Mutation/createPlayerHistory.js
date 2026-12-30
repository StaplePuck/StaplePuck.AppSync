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

// appsync/resolvers/Mutation/createPlayerHistory.ts
function request(ctx) {
  const { id, leagueId, positionTypeId, teamId, ...values } = ctx.arguments.input;
  return putItem({
    table: ctx.env.TableName,
    pk: `LEAGUE#${leagueId}`,
    sk: `#PHISTORY#${id}`,
    values: {
      ...values,
      id,
      leagueId,
      positionTypeId,
      teamId,
      type: "PLAYERHISTORY"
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL011dGF0aW9uL2NyZWF0ZVBsYXllckhpc3RvcnkudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBUyxZQUFxQjtBQTBJdkIsU0FBUyxRQUFRO0FBQUEsRUFDdEI7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFDRixHQUF3QztBQUN0QyxTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxLQUFLLEtBQUssU0FBUyxZQUFZLEVBQUUsSUFBSSxJQUFJLElBQUksR0FBRyxDQUFDO0FBQUEsSUFDakQsaUJBQWlCLEtBQUssU0FBUyxZQUFZLE1BQU07QUFBQSxJQUNqRDtBQUFBLEVBQ0Y7QUFDRjs7O0FDbkpPLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLFFBQU0sRUFBRSxJQUFJLFVBQVUsZ0JBQWdCLFFBQVEsR0FBRyxPQUFPLElBQUksSUFBSSxVQUFVO0FBRTFFLFNBQU8sUUFBUTtBQUFBLElBQ2IsT0FBTyxJQUFJLElBQUk7QUFBQSxJQUNmLElBQUksVUFBVSxRQUFRO0FBQUEsSUFDdEIsSUFBSSxhQUFhLEVBQUU7QUFBQSxJQUNuQixRQUFRO0FBQUEsTUFDTixHQUFHO0FBQUEsTUFDSDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsTUFBTTtBQUFBLElBQ1I7QUFBQSxFQUNGLENBQUM7QUFDSDtBQUVPLFNBQVMsU0FBUyxLQUFjO0FBQ3JDLFNBQU8sSUFBSTtBQUNiOyIsCiAgIm5hbWVzIjogW10KfQo=
