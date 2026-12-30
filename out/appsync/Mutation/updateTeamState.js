// appsync/resolvers/Mutation/updateTeamState.ts
function request(ctx) {
  const { seasonId, teamId, gameState } = ctx.arguments.input;
  return {
    operation: "UpdateItem",
    key: {
      PK: `SEASON#${seasonId}`,
      SK: `TEAM#${teamId}`
    },
    update: {
      expression: "SET gameState = :gameState",
      expressionValues: {
        ":gameState": gameState
      }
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vdXBkYXRlVGVhbVN0YXRlLnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUVPLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLFFBQU0sRUFBRSxVQUFVLFFBQVEsVUFBVSxJQUFJLElBQUksVUFBVTtBQUV0RCxTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxLQUFLO0FBQUEsTUFDSCxJQUFJLFVBQVUsUUFBUTtBQUFBLE1BQ3RCLElBQUksUUFBUSxNQUFNO0FBQUEsSUFDcEI7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOLFlBQVk7QUFBQSxNQUNaLGtCQUFrQjtBQUFBLFFBQ2hCLGNBQWM7QUFBQSxNQUNoQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQ0Y7QUFFTyxTQUFTLFNBQVMsS0FBYztBQUNyQyxTQUFPLElBQUk7QUFDYjsiLAogICJuYW1lcyI6IFtdCn0K
