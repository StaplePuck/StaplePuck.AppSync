import { Context, util } from "@aws-appsync/utils";

interface Commissioner {
  id: string;
  name: string;
}

export function request(ctx: Context) {
  const { id, name } = ctx.arguments.input;
  const newName = name.trim();

  const { league, user, fantasyTeam } = ctx.stash;

  const commissioners = league.commissioners as Commissioner[];

  const PK = `FANTASYTEAM#${id}`;
  const SK = PK;

  if (
    league.isLocked &&
    fantasyTeam.gm.id !== user.id &&
    !commissioners.some(c => c.id === user.id)
  ) {
    util.unauthorized();
  }

  const oldName = fantasyTeam.name;

  if (newName === oldName) {
    return {
      operation: "TransactGetItems",
      transactItems: [
        {
          table: ctx.env.TableName,
          key: util.dynamodb.toMapValues({ PK, SK })
        }
      ]
    };
  }

  const newKey = `FANTASYTEAMNAME#${league.id}#${newName}`;
  const oldKey = `FANTASYTEAMNAME#${league.id}#${oldName}`;

  return {
    operation: "TransactWriteItems",
    transactItems: [
      {
        table: ctx.env.TableName,
        operation: "UpdateItem",
        key: util.dynamodb.toMapValues({ PK, SK }),
        update: {
          expression: "SET name = :name",
          expressionValues: util.dynamodb.toMapValues({ ":name": newName })
        }
      },
      {
        table: ctx.env.TableName,
        operation: "PutItem",
        key: util.dynamodb.toMapValues({ PK: newKey, SK: newKey }),
        attributeValues: util.dynamodb.toMapValues({ id }),
        condition: "attribute_not_exists(PK)"
      },
      {
        table: ctx.env.TableName,
        operation: "DeleteItem",
        key: util.dynamodb.toMapValues({ PK: oldKey, SK: oldKey })
      }
    ]
  };
}

export function response(ctx: Context) {
  return ctx.result.items[0];
}
