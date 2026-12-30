import { util } from '@aws-appsync/utils';

export function response(ctx) {
  const userId = ctx.identity?.sub;
  const team = ctx.prev.result;

  if (!team) {
    util.error("Team not found", "NotFound");
  }

  if (team.gmId !== userId) {
    util.error("Only the GM can modify this team", "Unauthorized");
  }

  return team;
}
