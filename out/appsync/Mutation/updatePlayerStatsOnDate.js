// appsync/resolvers/Mutation/updatePlayerStatsOnDate.ts
function request(ctx) {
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
      type: "PLAYERSTATS"
    }
  };
}
function response(ctx) {
  return ctx.result;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vdXBkYXRlUGxheWVyU3RhdHNPbkRhdGUudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBRU8sU0FBUyxRQUFRLEtBQWM7QUFDcEMsUUFBTSxFQUFFLFVBQVUsVUFBVSxVQUFVLEdBQUcsT0FBTyxJQUFJLElBQUksVUFBVTtBQUVsRSxRQUFNLEtBQUssVUFBVSxRQUFRO0FBQzdCLFFBQU0sS0FBSyxRQUFRLFFBQVE7QUFFM0IsU0FBTztBQUFBLElBQ0wsV0FBVztBQUFBLElBQ1gsS0FBSyxFQUFFLElBQUksR0FBRztBQUFBLElBQ2QsaUJBQWlCO0FBQUEsTUFDZixHQUFHO0FBQUEsTUFDSDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBLFFBQVEsVUFBVSxRQUFRO0FBQUEsTUFDMUIsUUFBUSxVQUFVLFFBQVE7QUFBQSxNQUMxQixRQUFRLFVBQVUsUUFBUTtBQUFBLE1BQzFCLFFBQVEsUUFBUSxRQUFRO0FBQUEsTUFDeEIsTUFBTTtBQUFBLElBQ1I7QUFBQSxFQUNGO0FBQ0Y7QUFFTyxTQUFTLFNBQVMsS0FBYztBQUNyQyxTQUFPLElBQUk7QUFDYjsiLAogICJuYW1lcyI6IFtdCn0K
