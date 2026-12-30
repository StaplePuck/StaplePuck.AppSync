// appsync/resolvers/utils.ts
function pkFantasyTeam(id) {
  return `FANTASYTEAM#${id}`;
}
function skFantasyTeam(id) {
  return `FANTASYTEAM#${id}`;
}

// appsync/resolvers/Mutation/updateFantasyTeamScore.ts
function request(ctx) {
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
function response(ctx) {
  return {
    id: ctx.args.input.fantasyTeamId,
    todaysScore: ctx.args.input.scoreToday,
    score: ctx.args.input.scoreSeason
  };
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvdXRpbHMudHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vdXBkYXRlRmFudGFzeVRlYW1TY29yZS50cyJdLAogICJtYXBwaW5ncyI6ICI7QUE2RE8sU0FBUyxjQUFjLElBQWdCO0FBQzVDLFNBQU8sZUFBZSxFQUFFO0FBQzFCO0FBRU8sU0FBUyxjQUFjLElBQWdCO0FBQzVDLFNBQU8sZUFBZSxFQUFFO0FBQzFCOzs7QUMvRE8sU0FBUyxRQUNkLEtBQ0E7QUFDQSxRQUFNLEVBQUUsZUFBZSxZQUFZLFlBQVksSUFBSSxJQUFJLEtBQUs7QUFFNUQsU0FBTztBQUFBLElBQ0wsV0FBVztBQUFBLElBQ1gsS0FBSztBQUFBLE1BQ0gsSUFBSSxjQUFjLGFBQWE7QUFBQSxNQUMvQixJQUFJLGNBQWMsYUFBYTtBQUFBLElBQ2pDO0FBQUEsSUFDQSxRQUFRO0FBQUEsTUFDTixZQUFZO0FBQUEsTUFDWixrQkFBa0I7QUFBQSxRQUNoQixPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQ0Y7QUFFTyxTQUFTLFNBQ2QsS0FDc0I7QUFDdEIsU0FBTztBQUFBLElBQ0wsSUFBSSxJQUFJLEtBQUssTUFBTTtBQUFBLElBQ25CLGFBQWEsSUFBSSxLQUFLLE1BQU07QUFBQSxJQUM1QixPQUFPLElBQUksS0FBSyxNQUFNO0FBQUEsRUFDeEI7QUFDRjsiLAogICJuYW1lcyI6IFtdCn0K
