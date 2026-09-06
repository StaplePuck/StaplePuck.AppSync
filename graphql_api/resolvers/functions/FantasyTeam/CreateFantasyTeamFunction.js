import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const name = ctx.arguments.input.name.trim();
  const { user, league, leagueTeams } = ctx.stash;
  let { gm } = ctx.arguments.input;
  const id = util.autoId();
  const type = 'FANTASYTEAM';
  const PK = `${type}#${id}`;
  const SK = `${type}#${id}`;
  const fantasyNameKey = `FANTASYTEAMNAME#${league.id}#${name.toUpperCase()}`;

  if (league.isLocked) {
    util.error('League is locked');
  }
  if (!league.allowMultipleTeams && leagueTeams.find(x => x.gm.id === user.id)) {
    util.error('User already has a team in the league');
  }

  const { TableName } = ctx.env;


  if (!gm) {
    gm = { 
      id: user.id, 
      name: user.name,
    };
  }

  return {
    operation: 'TransactWriteItems',
    transactItems: [
      {
        table: TableName,
        operation: 'PutItem',
        key: util.dynamodb.toMapValues({ PK: fantasyNameKey, SK: fantasyNameKey }),
        attributeValues: util.dynamodb.toMapValues({ id }),
        condition: "attribute_not_exists(PK)",
      },
      {
        table: TableName,
        operation: 'PutItem',
        key: util.dynamodb.toMapValues({ PK, SK }),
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
            type 
        }),
      },
    ],
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  return ctx.result.items[1];
}
