import { Context } from "@aws-appsync/utils";
import { putItem } from "../dynamo";

export function request(ctx: Context) {
  const { id, ...values } = ctx.arguments.input;

  return putItem({
    table: ctx.env.TableName,
    pk: `LEAGUE#${id}`,
    sk: `LEAGUE#${id}`,
    values: {
      ...values,
      id,
      type: "LEAGUE",
      GSI2PK: `LEAGUE#${id}`,
      GSI2SK: `LEAGUE#${id}`,
    },
  });
}

export function response(ctx: Context) {
  return ctx.result;
}