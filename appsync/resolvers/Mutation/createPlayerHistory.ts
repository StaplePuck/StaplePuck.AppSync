import { Context } from "@aws-appsync/utils";
import { putItem } from "../dynamo";

export function request(ctx: Context) {
  const { id, leagueId, positionTypeId, teamId, ...values } = ctx.arguments.input;

  return putItem({
    table: ctx.env.TableName,
    pk: `LEAGUE#${leagueId}`,
    sk: `#PHISTORY#${id}`,
    values: {
      ...values,
      id,
      leagueId,
      positionTypeId,
      teamId,
      type: "PLAYERHISTORY",
    },
  });
}

export function response(ctx: Context) {
  return ctx.result;
}