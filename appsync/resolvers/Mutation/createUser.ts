import { Context, util } from "@aws-appsync/utils";
import { getUserId } from "../userUtil";

export function request(ctx: Context) {
  const name = ctx.arguments.input.name.trim();
  const { email } = ctx.arguments.input;
  let { id } = ctx.arguments.input;

  if (!id) id = getUserId(ctx.identity);

  const PK = `USER#${id}`;
  const usernameKey = `USERNAME#${name.toUpperCase()}`;

  return {
    operation: "TransactWriteItems",
    transactItems: [
      {
        table: ctx.env.TableName,
        operation: "PutItem",
        key: util.dynamodb.toMapValues({ PK: usernameKey, SK: usernameKey }),
        attributeValues: util.dynamodb.toMapValues({ id }),
        condition: "attribute_not_exists(PK)",
      },
      {
        table: ctx.env.TableName,
        operation: "PutItem",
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

export function response(ctx: Context) {
  return ctx.result.items[1];
}