import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const id = ctx.identity.sub;
  const PK = `USER#${id}`;
  
  return {
    operation: 'Query',
    index: 'GSI1',
    query: {
        expression: 'GSI1PK = :pk and begins_with(GSI1SK, :type)',
        expressionValues: util.dynamodb.toMapValues({ ':pk': PK, ':type': 'FANTASYTEAM#' }),
    },
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  return ctx.result.items;
}
