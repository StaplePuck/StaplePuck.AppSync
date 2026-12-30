// appsync/resolvers/filters.ts
function applyTeamAndPositionFilters(items, args) {
  let filtered = items;
  if (args.teamId) {
    filtered = filtered.filter((i) => i.teamId === args.teamId);
  }
  if (args.positionTypeId !== void 0 && args.positionTypeId !== null) {
    const posId = Number(args.positionTypeId);
    filtered = filtered.filter((i) => i.positionTypeId === posId);
  }
  return filtered;
}
export {
  applyTeamAndPositionFilters
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvZmlsdGVycy50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFjTyxTQUFTLDRCQUNkLE9BQ0EsTUFDSztBQUNMLE1BQUksV0FBVztBQUVmLE1BQUksS0FBSyxRQUFRO0FBQ2YsZUFBVyxTQUFTLE9BQU8sT0FBSyxFQUFFLFdBQVcsS0FBSyxNQUFNO0FBQUEsRUFDMUQ7QUFFQSxNQUFJLEtBQUssbUJBQW1CLFVBQWEsS0FBSyxtQkFBbUIsTUFBTTtBQUNyRSxVQUFNLFFBQVEsT0FBTyxLQUFLLGNBQWM7QUFDeEMsZUFBVyxTQUFTLE9BQU8sT0FBSyxFQUFFLG1CQUFtQixLQUFLO0FBQUEsRUFDNUQ7QUFFQSxTQUFPO0FBQ1Q7IiwKICAibmFtZXMiOiBbXQp9Cg==
