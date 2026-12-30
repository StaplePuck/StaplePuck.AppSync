import { Context } from "@aws-appsync/utils";
import { putItem } from "../dynamo";

export function request(ctx: Context) {
  const { id, leagueId, ...values } = ctx.arguments.input;

  return putItem({
    table: ctx.env.TableName,
    pk: `LEAGUE#${leagueId}`,
    sk: `SPAN#${id}`,
    values: {
      ...values,
      id,
      leagueId,
      type: "SEASON",
    },
  });
}

export function response(ctx: Context) {
  return ctx.result;
}