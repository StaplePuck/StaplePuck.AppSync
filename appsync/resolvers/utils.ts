// utils.ts
// Clean, typed PK/SK/GSI builders for your entire Dynamo schema.

//
// ─── TYPES ────────────────────────────────────────────────────────────────
//

export type Id = string | number;

//
// ─── PRIMARY KEY BUILDERS ─────────────────────────────────────────────────
//

export function pkSeason(seasonId: Id): string {
  return `SEASON#${seasonId}`;
}

export function skSeason(seasonId: Id): string {
  return `SEASON#${seasonId}`;
}

export function pkLeague(leagueId: Id): string {
  return `LEAGUE#${leagueId}`;
}

export function skLeague(leagueId: Id): string {
  return `LEAGUE#${leagueId}`;
}

export function pkTeam(seasonId: Id): string {
  return `SEASON#${seasonId}`;
}

export function skTeam(teamId: Id): string {
  return `TEAM#${teamId}`;
}

export function pkPlayer(seasonId: Id): string {
  return `SEASON#${seasonId}`;
}

export function skPlayer(playerId: Id): string {
  return `PLAYER#${playerId}`;
}

export function pkPlayerHistory(leagueId: Id): string {
  return `LEAGUE#${leagueId}`;
}

export function skPlayerHistory(playerId: Id): string {
  return `#PHISTORY#${playerId}`;
}

export function pkPlayerStats(playerId: Id): string {
  return `PLAYER#${playerId}`;
}

export function skPlayerStats(dateId: Id): string {
  return `DATE#${dateId}`;
}

export function pkFantasyTeam(id: Id): string {
  return `FANTASYTEAM#${id}`;
}

export function skFantasyTeam(id: Id): string {
  return `FANTASYTEAM#${id}`;
}

export function pkFantasyTeamPlayer(fantasyTeamId: Id): string {
  return `FANTASYTEAM#${fantasyTeamId}`;
}

export function skFantasyTeamPlayer(playerId: Id): string {
  return `PLAYER#${playerId}`;
}

export function pkPlayerScore(leagueId: Id): string {
  return `LEAGUE#${leagueId}`;
}

export function skPlayerScore(playerId: Id): string {
  return `PLAYER#${playerId}`;
}

export function pkUser(id: Id): string {
  return `USER#${id}`;
}

export function skUser(id: Id): string {
  return `USER#${id}`;
}

export function pkMapping(): string {
  return `MAPPING`;
}

export function skMapping(type: string, extId: Id): string {
  return `${type}#${extId}`;
}

export function pkEmail(email: string): string {
  return `EMAIL#${email}`;
}

export function skEmail(email: string): string {
  return `EMAIL#${email}`;
}

//
// ─── GENERIC BUILDERS (LEGACY COMPAT) ─────────────────────────────────────
//

export function buildPK(type: string, id: Id): string {
  return `${type}#${id}`;
}

//
// ─── GSI1 BUILDERS ─────────────────────────────────────────────────────────
//

export function gsi1PKSeason(seasonId: Id): string {
  return `SEASON#${seasonId}`;
}

export function gsi1PKUser(extId: Id): string {
  return `USER#${extId}`;
}

export function gsi1SKPlayer(playerId: Id): string {
  return `PLAYER#${playerId}`;
}

export function gsi1SKFantasyTeam(id: Id): string {
  return `FANTASYTEAM#${id}`;
}

export function buildGSI1PK(type: string, id: Id): string {
  return `${type}#${id}`;
}

//
// ─── GSI2 BUILDERS ─────────────────────────────────────────────────────────
//

export function gsi2PKLeague(leagueId: Id): string {
  return `LEAGUE#${leagueId}`;
}

export function gsi2SKPlayer(playerId: Id): string {
  return `PLAYER#${playerId}`;
}

export function gsi2SKFantasyTeam(id: Id): string {
  return `FANTASYTEAM#${id}`;
}

export function gsi2SKPosition(id: Id): string {
  return `POSITION#${id}`;
}

export function gsi2SKDate(dateId: Id): string {
  return `#DATE#${dateId}`;
}

export function buildGSI2PK(type: string, id: Id): string {
  return `${type}#${id}`;
}

//
// ─── UTILITY HELPERS ──────────────────────────────────────────────────────
//

export function upper(value: string): string {
  return value.toUpperCase();
}

export function fantasyTeamNameKey(leagueId: Id, name: string): string {
  return `FANTASYTEAMNAME#${leagueId}#${upper(name)}`;
}

export function usernameKey(name: string): string {
  return `USERNAME#${upper(name)}`;
}
