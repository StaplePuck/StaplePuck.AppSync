import { util } from '@aws-appsync/utils';

export function request(ctx) {  
  const { email, receiveEmails, receiveNotifications, receiveNegativeNotifications } = ctx.arguments.input;
  const id = ctx.identity.sub;
  const PK = `USER#${id}`;
  return {
    operation: 'UpdateItem',
      key: util.dynamodb.toMapValues({ PK, SK: PK }),
      update: {
        expression: 'SET email = :email, receiveEmails = :receiveEmails, receiveNotifications = :receiveNotifications, receiveNegativeNotifications = :receiveNegativeNotification',
        expressionValues: util.dynamodb.toMapValues({ 
          ':email': email,
          ':receiveEmails': receiveEmails,
          ':receiveNotifications': receiveNotifications,
          ':receiveNegativeNotifications': receiveNegativeNotifications,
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
