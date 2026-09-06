import { util } from '@aws-appsync/utils';

export function request(ctx) {
  let { id, ...values } = ctx.arguments.input;
  if (!id) {
    id = util.autoId();
  }
  const PK = `SEASON#${id}`;
  const SK = `SEASON#${id}`;
  return dynamodbPutRequest({ key: { PK, SK }, values: { ...values, PK, SK, id, type: "SEASON", GSI1PK: PK, GSI1SK: PK } });
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  return ctx.result;
}

function dynamodbPutRequest({ key, values }) {
  return {
    operation: 'PutItem',
    key: util.dynamodb.toMapValues(key),
    attributeValues: util.dynamodb.toMapValues(values)
  };
}