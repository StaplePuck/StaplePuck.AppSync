import { util, Context } from "@aws-appsync/utils";
import { User } from "../types/generated";
import { getUserId } from "../userUtil";

/**
 * Loads the authenticated user from DynamoDB and stashes it.
 */
export function request(ctx: Context) {
  const userId = getUserId(ctx.identity);
  const PK = `USER#${userId}`;
  const SK = PK;

  const { TableName } = ctx.env;

  return {
    operation: "GetItem",
    key: util.dynamodb.toMapValues({ PK, SK }),
    table: TableName,
  };
}

export function response(ctx: Context): User {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const user = ctx.prev?.result as User | null;
  if (!user) {
    util.error("User not found", "NotFound");
  }

  ctx.stash.user = user;
  return user;
}

