import { util } from '@aws-appsync/utils';

export function request(ctx) {  
  const { id, isPaid } = ctx.arguments.input;
  const PK = `FANTASYTEAM#${id}`;

  return {
    operation: 'UpdateItem',
    key: util.dynamodb.toMapValues({ PK, SK }),
    update: {
      expression: 'SET isPaid = :isPaid',
      expressionValues: util.dynamodb.toMapValues({ ':isPaid': isPaid }),
    },
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  return ctx.result;
}
