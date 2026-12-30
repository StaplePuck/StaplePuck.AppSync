// appsync/resolvers/dynamo.ts
import { util } from "@aws-appsync/utils";
function updateItem({
  pk,
  sk,
  values
}) {
  const expressionNames = {};
  const rawExpressionValues = {};
  const sets = [];
  const removes = [];
  for (const [key, value] of Object.entries(values)) {
    const name = `#${key}`;
    const val = `:${key}`;
    expressionNames[name] = key;
    if (value === null || value === void 0) {
      removes.push(name);
    } else {
      sets.push(`${name} = ${val}`);
      rawExpressionValues[val] = value;
    }
  }
  let expression = "";
  if (sets.length > 0) expression += `SET ${sets.join(", ")}`;
  if (removes.length > 0) {
    if (expression.length > 0) expression += " ";
    expression += `REMOVE ${removes.join(", ")}`;
  }
  if (!expression) {
    util.error("No valid update expression generated", "BadRequest");
  }
  return {
    operation: "UpdateItem",
    key: util.dynamodb.toMapValues({ PK: pk, SK: sk }),
    update: {
      expression,
      expressionNames,
      expressionValues: util.dynamodb.toMapValues(rawExpressionValues)
    }
  };
}

// appsync/resolvers/Mutation/updateLeague.ts
function request(ctx) {
  const { id, ...values } = ctx.args;
  return updateItem({
    table: ctx.env.TableName,
    pk: `LEAGUE#${id}`,
    sk: `LEAGUE#${id}`,
    values
  });
}
function response(ctx) {
  return ctx.result;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIiwgIi4uLy4uLy4uL2FwcHN5bmMvcmVzb2x2ZXJzL011dGF0aW9uL3VwZGF0ZUxlYWd1ZS50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFTLFlBQXFCO0FBZ0x2QixTQUFTLFdBQVc7QUFBQSxFQUN6QjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQ0YsR0FBOEM7QUFDNUMsUUFBTSxrQkFBMEMsQ0FBQztBQUNqRCxRQUFNLHNCQUEyQyxDQUFDO0FBQ2xELFFBQU0sT0FBaUIsQ0FBQztBQUN4QixRQUFNLFVBQW9CLENBQUM7QUFFM0IsYUFBVyxDQUFDLEtBQUssS0FBSyxLQUFLLE9BQU8sUUFBUSxNQUFNLEdBQUc7QUFDakQsVUFBTSxPQUFPLElBQUksR0FBRztBQUNwQixVQUFNLE1BQU0sSUFBSSxHQUFHO0FBRW5CLG9CQUFnQixJQUFJLElBQUk7QUFFeEIsUUFBSSxVQUFVLFFBQVEsVUFBVSxRQUFXO0FBQ3pDLGNBQVEsS0FBSyxJQUFJO0FBQUEsSUFDbkIsT0FBTztBQUNMLFdBQUssS0FBSyxHQUFHLElBQUksTUFBTSxHQUFHLEVBQUU7QUFDNUIsMEJBQW9CLEdBQUcsSUFBSTtBQUFBLElBQzdCO0FBQUEsRUFDRjtBQUVBLE1BQUksYUFBYTtBQUNqQixNQUFJLEtBQUssU0FBUyxFQUFHLGVBQWMsT0FBTyxLQUFLLEtBQUssSUFBSSxDQUFDO0FBQ3pELE1BQUksUUFBUSxTQUFTLEdBQUc7QUFDdEIsUUFBSSxXQUFXLFNBQVMsRUFBRyxlQUFjO0FBQ3pDLGtCQUFjLFVBQVUsUUFBUSxLQUFLLElBQUksQ0FBQztBQUFBLEVBQzVDO0FBRUEsTUFBSSxDQUFDLFlBQVk7QUFDZixTQUFLLE1BQU0sd0NBQXdDLFlBQVk7QUFBQSxFQUNqRTtBQUVBLFNBQU87QUFBQSxJQUNMLFdBQVc7QUFBQSxJQUNYLEtBQUssS0FBSyxTQUFTLFlBQVksRUFBRSxJQUFJLElBQUksSUFBSSxHQUFHLENBQUM7QUFBQSxJQUNqRCxRQUFRO0FBQUEsTUFDTjtBQUFBLE1BQ0E7QUFBQSxNQUNBLGtCQUFrQixLQUFLLFNBQVMsWUFBWSxtQkFBbUI7QUFBQSxJQUNqRTtBQUFBLEVBQ0Y7QUFDRjs7O0FDek5PLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLFFBQU0sRUFBRSxJQUFJLEdBQUcsT0FBTyxJQUFJLElBQUk7QUFFOUIsU0FBTyxXQUFXO0FBQUEsSUFDaEIsT0FBTyxJQUFJLElBQUk7QUFBQSxJQUNmLElBQUksVUFBVSxFQUFFO0FBQUEsSUFDaEIsSUFBSSxVQUFVLEVBQUU7QUFBQSxJQUNoQjtBQUFBLEVBQ0YsQ0FBQztBQUNIO0FBRU8sU0FBUyxTQUFTLEtBQWM7QUFDckMsU0FBTyxJQUFJO0FBQ2I7IiwKICAibmFtZXMiOiBbXQp9Cg==
