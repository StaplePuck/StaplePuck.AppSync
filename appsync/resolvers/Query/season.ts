import { Context } from "@aws-appsync/utils";
import { getItem, safeGetItem } from "../dynamo";
import { pkSeason, skSeason } from "../utils";
import { Season } from "../types/generated";

export function request(ctx: Context) {
  return getItem({
    table: ctx.env.TableName,
    pk: pkSeason(ctx.args.seasonId),
    sk: skSeason(ctx.args.seasonId),
  });
}

export function response(ctx: Context): Season {
  return safeGetItem<Season>(ctx);
}