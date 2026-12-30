import { Context, util } from "@aws-appsync/utils";

interface NotificationToken {
  token: string;
  created: string;
}

export function request(ctx: Context) {
  const { userId, token } = ctx.arguments.input;
  const user = ctx.prev.result;

  const tokens = user.notificationTokens as NotificationToken[];

  const index = tokens.findIndex(t => t.token === token);

  if (index < 0) {
    util.error("Token not found", "NotFound");
  }

  return {
    operation: "UpdateItem",
    key: {
      PK: `USER#${userId}`,
      SK: `USER#${userId}`
    },
    update: {
      expression: `REMOVE notificationTokens[${index}]`
    }
  };
}

export function response(ctx: Context) {
  return ctx.result;
}
