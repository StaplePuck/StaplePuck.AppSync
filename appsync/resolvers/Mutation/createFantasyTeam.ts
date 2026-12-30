import { Context, util } from "@aws-appsync/utils";

interface LeagueTeamInfo {
  gm: {
    id: string;
    name: string;
  };
  [key: string]: any;
}

export function request(ctx: Context) {
  const name = ctx.arguments.input.name.trim();
  const { user, league } = ctx.stash;
  const leagueTeams = ctx.stash.leagueTeams as LeagueTeamInfo[];

  let { gm } = ctx.arguments.input;

  if (league.isLocked) util.error("League is locked");

  if (!league.allowMultipleTeams &&
      leagueTeams.some(team => team.gm.id === user.id)) {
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

export function response(ctx: Context) {
  return ctx.result.items[1];
}
