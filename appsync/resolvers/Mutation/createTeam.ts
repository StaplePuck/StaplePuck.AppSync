import { Context } from "@aws-appsync/utils";
import { putItem } from "../dynamo";

export function request(ctx: Context) {
  const { id, seasonId, ...values } = ctx.arguments.input;

  return putItem({
    table: ctx.env.TableName,
    pk: `SEASON#${seasonId}`,
    sk: `TEAM#${id}`,
    values: {
      ...values,
      id,
      seasonId,
      type: "TEAM",
    },
  });
}

export function response(ctx: Context) {
  return ctx.result;
}