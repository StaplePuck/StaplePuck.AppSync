import { Context, util } from "@aws-appsync/utils";
import { putItem } from "../dynamo";

export function request(ctx: Context) {
  const { id, ...values } = ctx.arguments.input;

  return putItem({
    table: ctx.env.TableName,
    pk: `SPORT#${id}`,
    sk: `SPORT#${id}`,
    values: { ...values, id, type: "SPORT" },
  });
}

export function response(ctx: Context) {
  return ctx.result;
}