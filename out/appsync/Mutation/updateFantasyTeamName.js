// appsync/resolvers/Mutation/updateFantasyTeamName.ts
import { util } from "@aws-appsync/utils";
function request(ctx) {
  const { id, name } = ctx.arguments.input;
  const newName = name.trim();
  const { league, user, fantasyTeam } = ctx.stash;
  const commissioners = league.commissioners;
  const PK = `FANTASYTEAM#${id}`;
  const SK = PK;
  if (league.isLocked && fantasyTeam.gm.id !== user.id && !commissioners.some((c) => c.id === user.id)) {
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
function response(ctx) {
  return ctx.result.items[0];
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vdXBkYXRlRmFudGFzeVRlYW1OYW1lLnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQWtCLFlBQVk7QUFPdkIsU0FBUyxRQUFRLEtBQWM7QUFDcEMsUUFBTSxFQUFFLElBQUksS0FBSyxJQUFJLElBQUksVUFBVTtBQUNuQyxRQUFNLFVBQVUsS0FBSyxLQUFLO0FBRTFCLFFBQU0sRUFBRSxRQUFRLE1BQU0sWUFBWSxJQUFJLElBQUk7QUFFMUMsUUFBTSxnQkFBZ0IsT0FBTztBQUU3QixRQUFNLEtBQUssZUFBZSxFQUFFO0FBQzVCLFFBQU0sS0FBSztBQUVYLE1BQ0UsT0FBTyxZQUNQLFlBQVksR0FBRyxPQUFPLEtBQUssTUFDM0IsQ0FBQyxjQUFjLEtBQUssT0FBSyxFQUFFLE9BQU8sS0FBSyxFQUFFLEdBQ3pDO0FBQ0EsU0FBSyxhQUFhO0FBQUEsRUFDcEI7QUFFQSxRQUFNLFVBQVUsWUFBWTtBQUU1QixNQUFJLFlBQVksU0FBUztBQUN2QixXQUFPO0FBQUEsTUFDTCxXQUFXO0FBQUEsTUFDWCxlQUFlO0FBQUEsUUFDYjtBQUFBLFVBQ0UsT0FBTyxJQUFJLElBQUk7QUFBQSxVQUNmLEtBQUssS0FBSyxTQUFTLFlBQVksRUFBRSxJQUFJLEdBQUcsQ0FBQztBQUFBLFFBQzNDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsUUFBTSxTQUFTLG1CQUFtQixPQUFPLEVBQUUsSUFBSSxPQUFPO0FBQ3RELFFBQU0sU0FBUyxtQkFBbUIsT0FBTyxFQUFFLElBQUksT0FBTztBQUV0RCxTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxlQUFlO0FBQUEsTUFDYjtBQUFBLFFBQ0UsT0FBTyxJQUFJLElBQUk7QUFBQSxRQUNmLFdBQVc7QUFBQSxRQUNYLEtBQUssS0FBSyxTQUFTLFlBQVksRUFBRSxJQUFJLEdBQUcsQ0FBQztBQUFBLFFBQ3pDLFFBQVE7QUFBQSxVQUNOLFlBQVk7QUFBQSxVQUNaLGtCQUFrQixLQUFLLFNBQVMsWUFBWSxFQUFFLFNBQVMsUUFBUSxDQUFDO0FBQUEsUUFDbEU7QUFBQSxNQUNGO0FBQUEsTUFDQTtBQUFBLFFBQ0UsT0FBTyxJQUFJLElBQUk7QUFBQSxRQUNmLFdBQVc7QUFBQSxRQUNYLEtBQUssS0FBSyxTQUFTLFlBQVksRUFBRSxJQUFJLFFBQVEsSUFBSSxPQUFPLENBQUM7QUFBQSxRQUN6RCxpQkFBaUIsS0FBSyxTQUFTLFlBQVksRUFBRSxHQUFHLENBQUM7QUFBQSxRQUNqRCxXQUFXO0FBQUEsTUFDYjtBQUFBLE1BQ0E7QUFBQSxRQUNFLE9BQU8sSUFBSSxJQUFJO0FBQUEsUUFDZixXQUFXO0FBQUEsUUFDWCxLQUFLLEtBQUssU0FBUyxZQUFZLEVBQUUsSUFBSSxRQUFRLElBQUksT0FBTyxDQUFDO0FBQUEsTUFDM0Q7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGO0FBRU8sU0FBUyxTQUFTLEtBQWM7QUFDckMsU0FBTyxJQUFJLE9BQU8sTUFBTSxDQUFDO0FBQzNCOyIsCiAgIm5hbWVzIjogW10KfQo=
