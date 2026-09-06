import { util } from '@aws-appsync/utils';

export function request(ctx) {
  const { id } = ctx.arguments.input;
  const name = ctx.arguments.input.name.trim();
  const type = 'FANTASYTEAM';
  const PK = `${type}#${id}`;
  const SK = `${type}#${id}`;
  const { league, user, fantasyTeam } = ctx.stash;

  const { TableName } = ctx.env;

  if (league.isLocked && (fantasyTeam.gm.id != user.id && !league.commissioners.find(x => x.id === user.id))) {
    util.unauthorized();
  }

  const oldName = fantasyTeam.name;
  if (name === oldName) {
    return {
      operation: 'TransactGetItems',
      transactItems: [
          {
              table: TableName,
              key: util.dynamodb.toMapValues({ PK, SK })
          }
      ]
    };
  }
  const fantasyNamneKey = `FANTASYTEAMNAME#${league.id}#${name}`;
  const oldFantasyNamneKey = `FANTASYTEAMNAME#${league.id}#${oldName}`;

  return {
    operation: 'TransactWriteItems',
    transactItems: [
      {
        table: TableName,
        operation: 'UpdateItem',
        key: util.dynamodb.toMapValues({ PK, SK }),
        update: {
          expression: 'SET name = :name',
          expressionValues: util.dynamodb.toMapValues({ ':name': name }),
        },
      },
      {
        table: TableName,
        operation: 'PutItem',
        key: util.dynamodb.toMapValues({ PK: fantasyNamneKey, SK: fantasyNamneKey }),
        attributeValues: util.dynamodb.toMapValues({ id }),
        condition: "attribute_not_exists(PK)",
      },
      {
        table: TableName,
        operation: 'DeleteItem',
        key: util.dynamodb.toMapValues({ PK: oldFantasyNamneKey, SK: oldFantasyNamneKey }),
      }
    ],
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  return ctx.result.items[0];
}
