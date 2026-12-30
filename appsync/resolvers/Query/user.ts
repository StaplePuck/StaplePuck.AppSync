import { util, Context } from "@aws-appsync/utils";
import { User } from "../types/generated";
import { pkUser, skUser } from "../utils";
import { getItem, safeGetItem } from "../dynamo";
import { getUserId } from "../userUtil";

export function request(ctx: Context) {
  const userId = getUserId(ctx.identity);

  if (userId === null) {
    util.error("Authentication required", "Unauthorized");
  }

  const PK = pkUser(userId);
  const SK = skUser(userId);

  return getItem({
    table: ctx.env.TableName,
    pk: PK,
    sk: SK,
  });
}

export function response(ctx: Context): User {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }

  const user = safeGetItem<User>(ctx);

  if (!user) {
    util.error("User not found", "NotFound");
  }

  return user;
}
