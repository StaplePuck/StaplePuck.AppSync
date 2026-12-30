import { util } from '@aws-appsync/utils';

export function queryDynamo({
  ctx,
  index,
  pk,
  skPrefix,
  limitDefault = 50
}) {
  const limit = ctx.args.limit ?? limitDefault;

  const request = {
    operation: "Query",
    query: {
      expression: "PK = :pk",
      expressionValues: {
        ":pk": { S: pk }
      }
    },
    limit,
    nextToken: ctx.args.nextToken
  };

  if (index) request.index = index;

  if (skPrefix) {
    request.query.expression += " AND begins_with(SK, :sk)";
    request.query.expressionValues[":sk"] = { S: skPrefix };
  }

  return request;
}

export function responseDynamo(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  return {
    items: ctx.result.items,
    nextToken: ctx.result.nextToken
  };
}
