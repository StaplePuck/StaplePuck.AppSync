import { Context } from "@aws-appsync/utils";
import { putItem } from "../dynamo";

export function request(ctx: Context) {
  const { id, seasonId, ...values } = ctx.arguments.input;

  return putItem({
    table: ctx.env.TableName,
    pk: `SEASON#${seasonId}`,
    sk: `PLAYER#${id}`,
    values: {
      ...values,
      id,
      seasonId,
      type: "PLAYER",
      GSI1PK: `SEASON#${seasonId}`,
      GSI1SK: `PLAYER#${id}`,
    },
  });
}

export function response(ctx: Context) {
  return ctx.result;
}