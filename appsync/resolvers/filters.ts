export interface FilterArgs {
  teamId?: string | null;
  positionTypeId?: number | string | null;
}

export interface HasTeamAndPosition {
  teamId?: string;
  positionTypeId?: number;
}

/**
 * Applies optional team + position filters.
 * Works on flat items.
 */
export function applyTeamAndPositionFilters<T extends HasTeamAndPosition>(
  items: T[],
  args: FilterArgs
): T[] {
  let filtered = items;

  if (args.teamId) {
    filtered = filtered.filter(i => i.teamId === args.teamId);
  }

  if (args.positionTypeId !== undefined && args.positionTypeId !== null) {
    const posId = Number(args.positionTypeId);
    filtered = filtered.filter(i => i.positionTypeId === posId);
  }

  return filtered;
}
