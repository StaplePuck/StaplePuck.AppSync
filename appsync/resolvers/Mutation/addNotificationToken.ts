import { Context, util } from "@aws-appsync/utils";
import { getUserId } from "../userUtil";

export function request(ctx: Context) {
  const { token } = ctx.arguments.input;
  const id = getUserId(ctx.identity);

  const entry = { token, created: util.time.nowISO8601() };

  return {
    operation: "UpdateItem",
    key: { PK: `USER#${id}`, SK: `USER#${id}` },
    update: {
      expression: "SET notificationTokens = list_append(notificationTokens, :token)",
      expressionValues: { ":token": [entry] },
    },
  };
}

export function response(ctx: Context) {
  return ctx.result;
}