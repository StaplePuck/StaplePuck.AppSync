// appsync/resolvers/dynamo.ts
import { util } from "@aws-appsync/utils";
function queryDynamo({
  ctx,
  index,
  pk,
  skPrefix,
  limitDefault = 50
}) {
  const limit = ctx.args.limit ?? limitDefault;
  const req = {
    operation: "Query",
    query: {
      expression: "PK = :pk",
      expressionValues: { ":pk": pk }
    },
    limit,
    nextToken: ctx.args.nextToken
  };
  if (index) {
    req.index = index;
  }
  if (skPrefix) {
    req.query.expression += " AND begins_with(SK, :sk)";
    req.query.expressionValues[":sk"] = skPrefix;
  }
  return req;
}
function safeResponse(ctx) {
  const result = ctx.prev?.result;
  if (!result) {
    util.error("Empty result from DynamoDB", "InternalError");
  }
  return {
    items: Array.isArray(result.items) ? result.items : [],
    nextToken: result.nextToken ?? null
  };
}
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
function deleteItem({
  pk,
  sk
}) {
  return {
    operation: "DeleteItem",
    key: util.dynamodb.toMapValues({ PK: pk, SK: sk })
  };
}
function transactWrite(items) {
  const marshaledItems = items.map((item) => {
    const marshaled = {
      ...item,
      key: util.dynamodb.toMapValues(item.key)
    };
    if (item.attributeValues) {
      marshaled.attributeValues = util.dynamodb.toMapValues(item.attributeValues);
    }
    if (item.update) {
      marshaled.update = {
        expression: item.update.expression,
        expressionValues: util.dynamodb.toMapValues(item.update.expressionValues)
      };
    }
    return marshaled;
  });
  return {
    operation: "TransactWriteItems",
    transactItems: marshaledItems
  };
}
export {
  deleteItem,
  getItem,
  putItem,
  queryDynamo,
  safeGetItem,
  safeResponse,
  transactWrite,
  updateItem
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZHluYW1vLnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQVMsWUFBcUI7QUE2QnZCLFNBQVMsWUFBWTtBQUFBLEVBQzFCO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQSxlQUFlO0FBQ2pCLEdBQTBDO0FBQ3hDLFFBQU0sUUFBUSxJQUFJLEtBQUssU0FBUztBQUVoQyxRQUFNLE1BQTBCO0FBQUEsSUFDOUIsV0FBVztBQUFBLElBQ1gsT0FBTztBQUFBLE1BQ0wsWUFBWTtBQUFBLE1BQ1osa0JBQWtCLEVBQUUsT0FBTyxHQUFHO0FBQUEsSUFDaEM7QUFBQSxJQUNBO0FBQUEsSUFDQSxXQUFXLElBQUksS0FBSztBQUFBLEVBQ3RCO0FBRUEsTUFBSSxPQUFPO0FBQ1QsUUFBSSxRQUFRO0FBQUEsRUFDZDtBQUVBLE1BQUksVUFBVTtBQUNaLFFBQUksTUFBTSxjQUFjO0FBQ3hCLFFBQUksTUFBTSxpQkFBaUIsS0FBSyxJQUFJO0FBQUEsRUFDdEM7QUFFQSxTQUFPO0FBQ1Q7QUFLTyxTQUFTLGFBQ2QsS0FDMEM7QUFDMUMsUUFBTSxTQUFTLElBQUksTUFBTTtBQUV6QixNQUFJLENBQUMsUUFBUTtBQUNYLFNBQUssTUFBTSw4QkFBOEIsZUFBZTtBQUFBLEVBQzFEO0FBRUEsU0FBTztBQUFBLElBQ0wsT0FBTyxNQUFNLFFBQVEsT0FBTyxLQUFLLElBQUssT0FBTyxRQUFnQixDQUFDO0FBQUEsSUFDOUQsV0FBVyxPQUFPLGFBQWE7QUFBQSxFQUNqQztBQUNGO0FBb0JPLFNBQVMsUUFBUSxFQUFFLElBQUksR0FBRyxHQUF3QztBQUN2RSxTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxLQUFLLEVBQUUsSUFBSSxJQUFJLElBQUksR0FBRztBQUFBLEVBQ3hCO0FBQ0Y7QUFLTyxTQUFTLFlBQXFCLEtBQWlCO0FBQ3BELFFBQU0sU0FBUyxJQUFJLE1BQU07QUFFekIsTUFBSSxDQUFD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
