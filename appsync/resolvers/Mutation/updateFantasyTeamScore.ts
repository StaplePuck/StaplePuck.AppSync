import { pkFantasyTeam, skFantasyTeam } from "../utils";
import { Context, util } from "@aws-appsync/utils";
import { UpdateFantasyTeamScoreInput, FantasyTeam } from "../types/generated";

export function request(
  ctx: Context<{ input: UpdateFantasyTeamScoreInput }>
) {
  const { fantasyTeamId, scoreToday, scoreSeason } = ctx.args.input;

  return {
    operation: "UpdateItem",
    key: {
      PK: pkFantasyTeam(fantasyTeamId),
      SK: skFantasyTeam(fantasyTeamId)
    },
    update: {
      expression: "SET scoreToday = :st, scoreSeason = :ss",
      expressionValues: {
        ":st": scoreToday,
        ":ss": scoreSeason
      }
    }
  };
}

export function response(
  ctx: Context<{ input: UpdateFantasyTeamScoreInput }>
): Partial<FantasyTeam> {
  return {
    id: ctx.args.input.fantasyTeamId,
    todaysScore: ctx.args.input.scoreToday,
    score: ctx.args.input.scoreSeason
  };
}
