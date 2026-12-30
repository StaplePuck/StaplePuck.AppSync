import { Context } from "@aws-appsync/utils";

export function request(ctx: Context) {
  const { gameDate, seasonId, playerId, ...values } = ctx.arguments.input;

  const PK = `PLAYER#${playerId}`;
  const SK = `DATE#${gameDate}`;

  return {
    operation: "PutItem",
    key: { PK, SK },
    attributeValues: {
      ...values,
      PK,
      SK,
      gameDate,
      seasonId,
      playerId,
      GSI1PK: `SEASON#${seasonId}`,
      GSI1SK: `PLAYER#${playerId}`,
      GSI2PK: `SEASON#${seasonId}`,
      GSI2SK: `DATE#${gameDate}`,
      type: "PLAYERSTATS",
    },
  };
}

export function response(ctx: Context) {
  return ctx.result;
}