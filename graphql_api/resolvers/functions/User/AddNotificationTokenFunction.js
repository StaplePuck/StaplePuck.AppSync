import { util } from '@aws-appsync/utils';

export function request(ctx) {  
  const { token } = ctx.arguments.input;
  const id = ctx.identity.sub;
  const PK = `USER#${id}`;

  const notificationTokens = { token, created: util.time.nowISO8601() };
  return {
    operation: 'UpdateItem',
      key: util.dynamodb.toMapValues({ PK, SK: PK }),
      update: {
        expression: 'SET notificationTokens = list_append(notificationTokens, :token)',
        expressionValues: util.dynamodb.toMapValues({ 
          ':token': notificationTokens,
        }),
      },
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  return ctx.result;
}
