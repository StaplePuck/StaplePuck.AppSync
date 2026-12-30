import { Context, util } from "@aws-appsync/utils";
import { putItem } from "../dynamo";

export function request(ctx: Context) {
  let { id, ...values } = ctx.arguments.input;
  if (!id) id = util.autoId();

  const PK = `SEASON#${id}`;

  return putItem({
    table: ctx.env.TableName,
    pk: PK,
    sk: PK,
    values: {
      ...values,
      PK,
      SK: PK,
      id,
      type: "SEASON",
      GSI1PK: PK,
      GSI1SK: PK,
    },
  });
}

export function response(ctx: Context) {
  return ctx.result;
}