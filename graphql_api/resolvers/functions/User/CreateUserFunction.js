import { util } from '@aws-appsync/utils';

export function request(ctx) {  
  const name = ctx.arguments.input.name.trim();
  const { email } = ctx.arguments.input;
  let { id } = ctx.arguments.input;
  if (!id) {
    id = ctx.identity.sub;
  }
  const PK = `USER#${id}`;
  const userKey = `USERNAME#${name.toUpperCase()}`;

  return {
    operation: 'TransactWriteItems',
    transactItems: [
      {
        table: ctx.env.TableName,
        operation: 'PutItem',
        key: util.dynamodb.toMapValues({ PK: userKey, SK: userKey }),
        attributeValues: util.dynamodb.toMapValues({ id }),
        condition: "attribute_not_exists(PK)",
      },
      {
        table: ctx.env.TableName,
        operation: 'PutItem',
        key: util.dynamodb.toMapValues({ PK, SK: PK }),
        attributeValues: util.dynamodb.toMapValues({ 
            PK,
            SK: PK,
            id, 
            email,
            type: "USER", 
        }),
      },
    ],
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  return ctx.result.items[1];
}
