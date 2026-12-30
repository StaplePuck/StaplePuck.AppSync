// appsync/resolvers/Query/getLeagueInfo.ts
import { util as util2 } from "@aws-appsync/utils";

// appsync/resolvers/dynamo.ts
import { util } from "@aws-appsync/utils";
function getItem({ pk, sk }) {
  return {
    operation: "GetItem",
    key: { PK: pk, SK: sk }
  };
}

// appsync/resolvers/utils.ts
function pkLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}
function skLeague(leagueId) {
  return `LEAGUE#${leagueId}`;
}
function pkUser(id) {
  return `USER#${id}`;
}
function skUser(id) {
  return `USER#${id}`;
}

// appsync/resolvers/userUtil.ts
function getUserId(identity) {
  if (!identity) return null;
  if (identity.sub && typeof identity.sub === "string") {
    return identity.sub;
  }
  if (identity.issuer && identity.sub && typeof identity.sub === "string") {
    return identity.sub;
  }
  if (identity.resolverContext && typeof identity.resolverContext.sub === "string") {
    return identity.resolverContext.sub;
  }
  return null;
}

// appsync/resolvers/Query/getLeagueInfo.ts
function request(ctx) {
  let { leagueId } = ctx.arguments;
  if (!leagueId) {
    leagueId = ctx.stash.leagueId;
  }
  if (!leagueId) {
    util2.error("leagueId is required", "BadRequest");
  }
  const userId = getUserId(ctx.identity);
  if (!userId) {
    util2.error("Authentication required", "Unauthorized");
  }
  const userPK = pkUser(userId);
  const userSK = skUser(userId);
  const leaguePK = pkLeague(leagueId);
  const leagueSK = skLeague(leagueId);
  const table = ctx.env.TableName;
  return {
    operation: "TransactGetItems",
    transactItems: [
      getItem({ table, pk: userPK, sk: userSK }),
      getItem({ table, pk: leaguePK, sk: leagueSK })
    ]
  };
}
function response(ctx) {
  if (ctx.error) {
    util2.error(ctx.error.message, ctx.error.type);
  }
  const items = ctx.result.items;
  if (!items || items.length < 2) {
    util2.error("Missing user or league record", "InternalError");
  }
  const user = items[0];
  const league = items[1];
  ctx.stash.user = user;
  ctx.stash.league = league;
  return items;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvUXVlcnkvZ2V0TGVhZ3VlSW5mby50cyIsICIuLi8uLi8uLi9hcHBzeW5jL3Jlc29sdmVycy9keW5hbW8udHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvdXRpbHMudHMiLCAiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvdXNlclV0aWwudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBQUEsU0FBa0IsUUFBQUEsYUFBWTs7O0FDQTlCLFNBQVMsWUFBcUI7QUFnR3ZCLFNBQVMsUUFBUSxFQUFFLElBQUksR0FBRyxHQUF3QztBQUN2RSxTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxLQUFLLEVBQUUsSUFBSSxJQUFJLElBQUksR0FBRztBQUFBLEVBQ3hCO0FBQ0Y7OztBQ2hGTyxTQUFTLFNBQVMsVUFBc0I7QUFDN0MsU0FBTyxVQUFVLFFBQVE7QUFDM0I7QUFFTyxTQUFTLFNBQVMsVUFBc0I7QUFDN0MsU0FBTyxVQUFVLFFBQVE7QUFDM0I7QUEwRE8sU0FBUyxPQUFPLElBQWdCO0FBQ3JDLFNBQU8sUUFBUSxFQUFFO0FBQ25CO0FBRU8sU0FBUyxPQUFPLElBQWdCO0FBQ3JDLFNBQU8sUUFBUSxFQUFFO0FBQ25COzs7QUN6Rk8sU0FBUyxVQUFVLFVBQThCO0FBQ3RELE1BQUksQ0FBQyxTQUFVLFFBQU87QUFHdEIsTUFBSSxTQUFTLE9BQU8sT0FBTyxTQUFTLFFBQVEsVUFBVTtBQUNwRCxXQUFPLFNBQVM7QUFBQSxFQUNsQjtBQUdBLE1BQUksU0FBUyxVQUFVLFNBQVMsT0FBTyxPQUFPLFNBQVMsUUFBUSxVQUFVO0FBQ3ZFLFdBQU8sU0FBUztBQUFBLEVBQ2xCO0FBR0EsTUFDRSxTQUFTLG1CQUNULE9BQU8sU0FBUyxnQkFBZ0IsUUFBUSxVQUN4QztBQUNBLFdBQU8sU0FBUyxnQkFBZ0I7QUFBQSxFQUNsQztBQUVBLFNBQU87QUFDVDs7O0FIZk8sU0FBUyxRQUFRLEtBQWM7QUFDcEMsTUFBSSxFQUFFLFNBQVMsSUFBSSxJQUFJO0FBR3ZCLE1BQUksQ0FBQyxVQUFVO0FBQ2IsZUFBVyxJQUFJLE1BQU07QUFBQSxFQUN2QjtBQUVBLE1BQUksQ0FBQyxVQUFVO0FBQ2IsSUFBQUMsTUFBSyxNQUFNLHdCQUF3QixZQUFZO0FBQUEsRUFDakQ7QUFFQSxRQUFNLFNBQVMsVUFBVSxJQUFJLFFBQVE7QUFDckMsTUFBSSxDQUFDLFFBQVE7QUFDWCxJQUFBQSxNQUFLLE1BQU0sMkJBQTJCLGNBQWM7QUFBQSxFQUN0RDtBQUVBLFFBQU0sU0FBUyxPQUFPLE1BQU07QUFDNUIsUUFBTSxTQUFTLE9BQU8sTUFBTTtBQUU1QixRQUFNLFdBQVcsU0FBUyxRQUFRO0FBQ2xDLFFBQU0sV0FBVyxTQUFTLFFBQVE7QUFFbEMsUUFBTSxRQUFRLElBQUksSUFBSTtBQUV0QixTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxlQUFlO0FBQUEsTUFDYixRQUFRLEVBQUUsT0FBTyxJQUFJLFFBQVEsSUFBSSxPQUFPLENBQUM7QUFBQSxNQUN6QyxRQUFRLEVBQUUsT0FBTyxJQUFJLFVBQVUsSUFBSSxTQUFTLENBQUM7QUFBQSxJQUMvQztBQUFBLEVBQ0Y7QUFDRjtBQUVPLFNBQVMsU0FBUyxLQUFvQztBQUMzRCxNQUFJLElBQUksT0FBTztBQUNiLElBQUFBLE1BQUssTUFBTSxJQUFJLE1BQU0sU0FBUyxJQUFJLE1BQU0sSUFBSTtBQUFBLEVBQzlDO0FBRUEsUUFBTSxRQUFRLElBQUksT0FBTztBQUV6QixNQUFJLENBQUMsU0FBUyxNQUFNLFNBQVMsR0FBRztBQUM5QixJQUFBQSxNQUFLLE1BQU0saUNBQWlDLGVBQWU7QUFBQSxFQUM3RDtBQUVBLFFBQU0sT0FBTyxNQUFNLENBQUM7QUFDcEIsUUFBTSxTQUFTLE1BQU0sQ0FBQztBQUV0QixNQUFJLE1BQU0sT0FBTztBQUNqQixNQUFJLE1BQU0sU0FBUztBQUVuQixTQUFPO0FBQ1Q7IiwKICAibmFtZXMiOiBbInV0aWwiLCAidXRpbCJdCn0K
