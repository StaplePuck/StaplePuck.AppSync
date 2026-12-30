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

// appsync/resolvers/Mutation/createSport.ts
function request(ctx) {
  const { id, ...values } = ctx.arguments.input;
  return putItem({
    table: ctx.env.TableName,
    pk: `SPORT#${id}`,
    sk: `SPORT#${id}`,
    values: { ...values, id, type: "SPORT" }
  });
}
function response(ctx) {
  return ctx.result;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL011dGF0aW9uL2NyZWF0ZVNwb3J0LnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQVMsWUFBcUI7QUEwSXZCLFNBQVMsUUFBUTtBQUFBLEVBQ3RCO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQ0YsR0FBd0M7QUFDdEMsU0FBTztBQUFBLElBQ0wsV0FBVztBQUFBLElBQ1gsS0FBSyxLQUFLLFNBQVMsWUFBWSxFQUFFLElBQUksSUFBSSxJQUFJLEdBQUcsQ0FBQztBQUFBLElBQ2pELGlCQUFpQixLQUFLLFNBQVMsWUFBWSxNQUFNO0FBQUEsSUFDakQ7QUFBQSxFQUNGO0FBQ0Y7OztBQ25KTyxTQUFTLFFBQVEsS0FBYztBQUNwQyxRQUFNLEVBQUUsSUFBSSxHQUFHLE9BQU8sSUFBSSxJQUFJLFVBQVU7QUFFeEMsU0FBTyxRQUFRO0FBQUEsSUFDYixPQUFPLElBQUksSUFBSTtBQUFBLElBQ2YsSUFBSSxTQUFTLEVBQUU7QUFBQSxJQUNmLElBQUksU0FBUyxFQUFFO0FBQUEsSUFDZixRQUFRLEVBQUUsR0FBRyxRQUFRLElBQUksTUFBTSxRQUFRO0FBQUEsRUFDekMsQ0FBQztBQUNIO0FBRU8sU0FBUyxTQUFTLEtBQWM7QUFDckMsU0FBTyxJQUFJO0FBQ2I7IiwKICAibmFtZXMiOiBbXQp9Cg==
