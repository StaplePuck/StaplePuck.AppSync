import { Context } from "@aws-appsync/utils";

export function request(ctx: Context) {
  const { seasonId, teamId, gameState } = ctx.arguments.input;

  return {
    operation: "UpdateItem",
    key: {
      PK: `SEASON#${seasonId}`,
      SK: `TEAM#${teamId}`,
    },
    update: {
      expression: "SET gameState = :gameState",
      expressionValues: {
        ":gameState": gameState,
      },
    },
  };
}

export function response(ctx: Context) {
  return ctx.result;
}