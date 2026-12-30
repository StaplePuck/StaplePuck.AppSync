// appsync/resolvers/Mutation/createFantasyTeam.ts
import { util } from "@aws-appsync/utils";
function request(ctx) {
  const name = ctx.arguments.input.name.trim();
  const { user, league } = ctx.stash;
  const leagueTeams = ctx.stash.leagueTeams;
  let { gm } = ctx.arguments.input;
  if (league.isLocked) util.error("League is locked");
  if (!league.allowMultipleTeams && leagueTeams.some((team) => team.gm.id === user.id)) {
    util.error("User already has a team");
  }
  const id = util.autoId();
  const PK = `FANTASYTEAM#${id}`;
  const fantasyNameKey = `FANTASYTEAMNAME#${league.id}#${name.toUpperCase()}`;
  if (!gm) gm = { id: user.id, name: user.name };
  return {
    operation: "TransactWriteItems",
    transactItems: [
      {
        table: ctx.env.TableName,
        operation: "PutItem",
        key: util.dynamodb.toMapValues({ PK: fantasyNameKey, SK: fantasyNameKey }),
        attributeValues: util.dynamodb.toMapValues({ id }),
        condition: "attribute_not_exists(PK)"
      },
      {
        table: ctx.env.TableName,
        operation: "PutItem",
        key: util.dynamodb.toMapValues({ PK, SK: PK }),
        attributeValues: util.dynamodb.toMapValues({
          id,
          gm,
          name,
          league,
          isPaid: false,
          isValid: false,
          rank: 0,
          score: 0,
          todaysScore: 0,
          fantasyTeamPlayers: [],
          type: "FANTASYTEAM"
        })
      }
    ]
  };
}
function response(ctx) {
  return ctx.result.items[1];
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vY3JlYXRlRmFudGFzeVRlYW0udHMiXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBa0IsWUFBWTtBQVV2QixTQUFTLFFBQVEsS0FBYztBQUNwQyxRQUFNLE9BQU8sSUFBSSxVQUFVLE1BQU0sS0FBSyxLQUFLO0FBQzNDLFFBQU0sRUFBRSxNQUFNLE9BQU8sSUFBSSxJQUFJO0FBQzdCLFFBQU0sY0FBYyxJQUFJLE1BQU07QUFFOUIsTUFBSSxFQUFFLEdBQUcsSUFBSSxJQUFJLFVBQVU7QUFFM0IsTUFBSSxPQUFPLFNBQVUsTUFBSyxNQUFNLGtCQUFrQjtBQUVsRCxNQUFJLENBQUMsT0FBTyxzQkFDUixZQUFZLEtBQUssVUFBUSxLQUFLLEdBQUcsT0FBTyxLQUFLLEVBQUUsR0FBRztBQUNwRCxTQUFLLE1BQU0seUJBQXlCO0FBQUEsRUFDdEM7QUFFQSxRQUFNLEtBQUssS0FBSyxPQUFPO0FBQ3ZCLFFBQU0sS0FBSyxlQUFlLEVBQUU7QUFDNUIsUUFBTSxpQkFBaUIsbUJBQW1CLE9BQU8sRUFBRSxJQUFJLEtBQUssWUFBWSxDQUFDO0FBRXpFLE1BQUksQ0FBQyxHQUFJLE1BQUssRUFBRSxJQUFJLEtBQUssSUFBSSxNQUFNLEtBQUssS0FBSztBQUU3QyxTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxlQUFlO0FBQUEsTUFDYjtBQUFBLFFBQ0UsT0FBTyxJQUFJLElBQUk7QUFBQSxRQUNmLFdBQVc7QUFBQSxRQUNYLEtBQUssS0FBSyxTQUFTLFlBQVksRUFBRSxJQUFJLGdCQUFnQixJQUFJLGVBQWUsQ0FBQztBQUFBLFFBQ3pFLGlCQUFpQixLQUFLLFNBQVMsWUFBWSxFQUFFLEdBQUcsQ0FBQztBQUFBLFFBQ2pELFdBQVc7QUFBQSxNQUNiO0FBQUEsTUFDQTtBQUFBLFFBQ0UsT0FBTyxJQUFJLElBQUk7QUFBQSxRQUNmLFdBQVc7QUFBQSxRQUNYLEtBQUssS0FBSyxTQUFTLFlBQVksRUFBRSxJQUFJLElBQUksR0FBRyxDQUFDO0FBQUEsUUFDN0MsaUJBQWlCLEtBQUssU0FBUyxZQUFZO0FBQUEsVUFDekM7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBLFFBQVE7QUFBQSxVQUNSLFNBQVM7QUFBQSxVQUNULE1BQU07QUFBQSxVQUNOLE9BQU87QUFBQSxVQUNQLGFBQWE7QUFBQSxVQUNiLG9CQUFvQixDQUFDO0FBQUEsVUFDckIsTUFBTTtBQUFBLFFBQ1IsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGO0FBRU8sU0FBUyxTQUFTLEtBQWM7QUFDckMsU0FBTyxJQUFJLE9BQU8sTUFBTSxDQUFDO0FBQzNCOyIsCiAgIm5hbWVzIjogW10KfQo=
