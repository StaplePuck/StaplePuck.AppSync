import { util } from '@aws-appsync/utils';

export function request(ctx) {  
  const { userId, token } = ctx.arguments.input;
  const user = ctx.prev.result;
  
  const index = user.notificationTokens.findIndex(x => x.token === token);
  if (index < 0) {
    util.error('Token not found', 'Not Found');
  }
  const PK = `USER#${userId}`;
  return {
    operation: 'UpdateItem',
      key: util.dynamodb.toMapValues({ PK, SK: PK }),
      update: {
        expression: 'REMOVE notificationTokens[:index]',
        expressionValues: util.dynamodb.toMapValues({ 
          ':index': index,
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
