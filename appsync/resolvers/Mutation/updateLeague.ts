import { Context, util } from "@aws-appsync/utils";
import { updateItem } from "../dynamo";

export function request(ctx: Context) {
  const { id, ...values } = ctx.args;

  return updateItem({
    table: ctx.env.TableName,
    pk: `LEAGUE#${id}`,
    sk: `LEAGUE#${id}`,
    values,
  });
}

export function response(ctx: Context) {
  return ctx.result;
}