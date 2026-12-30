// appsync/resolvers/utils.ts
function pkSeason(seasonId) {
  return `SEASON#${seasonId}`;
}
function skSeason(seasonId) {
  return `SEASON#${seasonId}`;
}
function pkLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}
function skLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}
function pkTeam(seasonId) {
  return `SEASON#${seasonId}`;
}
function skTeam(teamId) {
  return `TEAM#${teamId}`;
}
function pkPlayer(seasonId) {
  return `SEASON#${seasonId}`;
}
function skPlayer(playerId) {
  return `PLAYER#${playerId}`;
}
function pkPlayerHistory(leagueId) {
  return `LEAGUE#${leagueId}`;
}
function skPlayerHistory(playerId) {
  return `#PHISTORY#${playerId}`;
}
function pkPlayerStats(playerId) {
  return `PLAYER#${playerId}`;
}
function skPlayerStats(dateId) {
  return `DATE#${dateId}`;
}
function pkFantasyTeam(id) {
  return `FANTASYTEAM#${id}`;
}
function skFantasyTeam(id) {
  return `FANTASYTEAM#${id}`;
}
function pkFantasyTeamPlayer(fantasyTeamId) {
  return `FANTASYTEAM#${fantasyTeamId}`;
}
function skFantasyTeamPlayer(playerId) {
  return `PLAYER#${playerId}`;
}
function pkPlayerScore(leagueId) {
  return `LEAGUE#${leagueId}`;
}
function skPlayerScore(playerId) {
  return `PLAYER#${playerId}`;
}
function pkUser(id) {
  return `USER#${id}`;
}
function skUser(id) {
  return `USER#${id}`;
}
function pkMapping() {
  return `MAPPING`;
}
function skMapping(type, extId) {
  return `${type}#${extId}`;
}
function pkEmail(email) {
  return `EMAIL#${email}`;
}
function skEmail(email) {
  return `EMAIL#${email}`;
}
function buildPK(type, id) {
  return `${type}#${id}`;
}
function gsi1PKSeason(seasonId) {
  return `SEASON#${seasonId}`;
}
function gsi1PKUser(extId) {
  return `USER#${extId}`;
}
function gsi1SKPlayer(playerId) {
  return `PLAYER#${playerId}`;
}
function gsi1SKFantasyTeam(id) {
  return `FANTASYTEAM#${id}`;
}
function buildGSI1PK(type, id) {
  return `${type}#${id}`;
}
function gsi2PKLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}
function gsi2SKPlayer(playerId) {
  return `PLAYER#${playerId}`;
}
function gsi2SKFantasyTeam(id) {
  return `FANTASYTEAM#${id}`;
}
function gsi2SKPosition(id) {
  return `POSITION#${id}`;
}
function gsi2SKDate(dateId) {
  return `#DATE#${dateId}`;
}
function buildGSI2PK(type, id) {
  return `${type}#${id}`;
}
function upper(value) {
  return value.toUpperCase();
}
function fantasyTeamNameKey(leagueId, name) {
  return `FANTASYTEAMNAME#${leagueId}#${upper(name)}`;
}
function usernameKey(name) {
  return `USERNAME#${upper(name)}`;
}
export {
  buildGSI1PK,
  buildGSI2PK,
  buildPK,
  fantasyTeamNameKey,
  gsi1PKSeason,
  gsi1PKUser,
  gsi1SKFantasyTeam,
  gsi1SKPlayer,
  gsi2PKLeague,
  gsi2SKDate,
  gsi2SKFantasyTeam,
  gsi2SKPlayer,
  gsi2SKPosition,
  pkEmail,
  pkFantasyTeam,
  pkFantasyTeamPlayer,
  pkLeague,
  pkMapping,
  pkPlayer,
  pkPlayerHistory,
  pkPlayerScore,
  pkPlayerStats,
  pkSeason,
  pkTeam,
  pkUser,
  skEmail,
  skFantasyTeam,
  skFantasyTeamPlayer,
  skLeague,
  skMapping,
  skPlayer,
  skPlayerHistory,
  skPlayerScore,
  skPlayerStats,
  skSeason,
  skTeam,
  skUser,
  upper,
  usernameKey
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvdXRpbHMudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBYU8sU0FBUyxTQUFTLFVBQXNCO0FBQzdDLFNBQU8sVUFBVSxRQUFRO0FBQzNCO0FBRU8sU0FBUyxTQUFTLFVBQXNCO0FBQzdDLFNBQU8sVUFBVSxRQUFRO0FBQzNCO0FBRU8sU0FBUyxTQUFTLFVBQXNCO0FBQzdDLFNBQU8sVUFBVSxRQUFRO0FBQzNCO0FBRU8sU0FBUyxTQUFTLFVBQXNCO0FBQzdDLFNBQU8sVUFBVSxRQUFRO0FBQzNCO0FBRU8sU0FBUyxPQUFPLFVBQXNCO0FBQzNDLFNBQU8sVUFBVSxRQUFRO0FBQzNCO0FBRU8sU0FBUyxPQUFPLFFBQW9CO0FBQ3pDLFNBQU8sUUFBUSxNQUFNO0FBQ3ZCO0FBRU8sU0FBUyxTQUFTLFVBQXNCO0FBQzdDLFNBQU8sVUFBVSxRQUFRO0FBQzNCO0FBRU8sU0FBUyxTQUFTLFVBQXNCO0FBQzdDLFNBQU8sVUFBVSxRQUFRO0FBQzNCO0FBRU8sU0FBUyxnQkFBZ0IsVUFBc0I7QUFDcEQsU0FBTyxVQUFVLFFBQVE7QUFDM0I7QUFFTyxTQUFTLGdCQUFnQixVQUFzQjtBQUNwRCxTQUFPLGFBQWEsUUFBUTtBQUM5QjtBQUVPLFNBQVMsY0FBYyxVQUFzQjtBQUNsRCxTQUFPLFVBQVUsUUFBUTtBQUMzQjtBQUVPLFNBQVMsY0FBYyxRQUFvQjtBQUNoRCxTQUFPLFFBQVEsTUFBTTtBQUN2QjtBQUVPLFNBQVMsY0FBYyxJQUFnQjtBQUM1QyxTQUFPLGVBQWUsRUFBRTtBQUMxQjtBQUVPLFNBQVMsY0FBYyxJQUFnQjtBQUM1QyxTQUFPLGVBQWUsRUFBRTtBQUMxQjtBQUVPLFNBQVMsb0JBQW9CLGVBQTJCO0FBQzdELFNBQU8sZUFBZSxhQUFhO0FBQ3JDO0FBRU8sU0FBUyxvQkFBb0IsVUFBc0I7QUFDeEQsU0FBTyxVQUFVLFFBQVE7QUFDM0I7QUFFTyxTQUFTLGNBQWMsVUFBc0I7QUFDbEQsU0FBTyxVQUFVLFFBQVE7QUFDM0I7QUFFTyxTQUFTLGNBQWMsVUFBc0I7QUFDbEQsU0FBTyxVQUFVLFFBQVE7QUFDM0I7QUFFTyxTQUFTLE9BQU8sSUFBZ0I7QUFDckMsU0FBTyxRQUFRLEVBQUU7QUFDbkI7QUFFTyxTQUFTLE9BQU8sSUFBZ0I7QUFDckMsU0FBTyxRQUFRLEVBQUU7QUFDbkI7QUFFTyxTQUFTLFlBQW9CO0FBQ2xDLFNBQU87QUFDVDtBQUVPLFNBQVMsVUFBVSxNQUFjLE9BQW1CO0FBQ3pELFNBQU8sR0FBRyxJQUFJLElBQUksS0FBSztBQUN6QjtBQUVPLFNBQVMsUUFBUSxPQUF1QjtBQUM3QyxTQUFPLFNBQVMsS0FBSztBQUN2QjtBQUVPLFNBQVMsUUFBUSxPQUF1QjtBQUM3QyxTQUFPLFNBQVMsS0FBSztBQUN2QjtBQU1PLFNBQVMsUUFBUSxNQUFjLElBQWdCO0FBQ3BELFNBQU8sR0FBRyxJQUFJLElBQUksRUFBRTtBQUN0QjtBQU1PLFNBQVMsYUFBYSxVQUFzQjtBQUNqRCxTQUFPLFVBQVUsUUFBUTtBQUMzQjtBQUVPLFNBQVMsV0FBVyxPQUFtQjtBQUM1QyxTQUFPLFFBQVEsS0FBSztBQUN0QjtBQUVPLFNBQVMsYUFBYSxVQUFzQjtBQUNqRCxTQUFPLFVBQVUsUUFBUTtBQUMzQjtBQUVPLFNBQVMsa0JBQWtCLElBQWdCO0FBQ2hELFNBQU8sZUFBZSxFQUFFO0FBQzFCO0FBRU8sU0FBUyxZQUFZLE1BQWMsSUFBZ0I7QUFDeEQsU0FBTyxHQUFHLElBQUksSUFBSSxFQUFFO0FBQ3RCO0FBTU8sU0FBUyxhQUFhLFVBQXNCO0FBQ2pELFNBQU8sVUFBVSxRQUFRO0FBQzNCO0FBRU8sU0FBUyxhQUFhLFVBQXNCO0FBQ2pELFNBQU8sVUFBVSxRQUFRO0FBQzNCO0FBRU8sU0FBUyxrQkFBa0IsSUFBZ0I7QUFDaEQsU0FBTyxlQUFlLEVBQUU7QUFDMUI7QUFFTyxTQUFTLGVBQWUsSUFBZ0I7QUFDN0MsU0FBTyxZQUFZLEVBQUU7QUFDdkI7QUFFTyxTQUFTLFdBQVcsUUFBb0I7QUFDN0MsU0FBTyxTQUFTLE1BQU07QUFDeEI7QUFFTyxTQUFTLFlBQVksTUFBYyxJQUFnQjtBQUN4RCxTQUFPLEdBQUcsSUFBSSxJQUFJLEVBQUU7QUFDdEI7QUFNTyxTQUFTLE1BQU0sT0FBdUI7QUFDM0MsU0FBTyxNQUFNLFlBQVk7QUFDM0I7QUFFTyxTQUFTLG1CQUFtQixVQUFjLE1BQXNCO0FBQ3JFLFNBQU8sbUJBQW1CLFFBQVEsSUFBSSxNQUFNLElBQUksQ0FBQztBQUNuRDtBQUVPLFNBQVMsWUFBWSxNQUFzQjtBQUNoRCxTQUFPLFlBQVksTUFBTSxJQUFJLENBQUM7QUFDaEM7IiwKICAibmFtZXMiOiBbXQp9Cg==
