// appsync/resolvers/Mutation/createUser.ts
import { util } from "@aws-appsync/utils";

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

// appsync/resolvers/Mutation/createUser.ts
function request(ctx) {
  const name = ctx.arguments.input.name.trim();
  const { email } = ctx.arguments.input;
  let { id } = ctx.arguments.input;
  if (!id) id = getUserId(ctx.identity);
  const PK = `USER#${id}`;
  const usernameKey = `USERNAME#${name.toUpperCase()}`;
  return {
    operation: "TransactWriteItems",
    transactItems: [
      {
        table: ctx.env.TableName,
        operation: "PutItem",
        key: util.dynamodb.toMapValues({ PK: usernameKey, SK: usernameKey }),
        attributeValues: util.dynamodb.toMapValues({ id }),
        condition: "attribute_not_exists(PK)"
      },
      {
        table: ctx.env.TableName,
        operation: "PutItem",
        key: util.dynamodb.toMapValues({ PK, SK: PK }),
        attributeValues: util.dynamodb.toMapValues({
          PK,
          SK: PK,
          id,
          email,
          type: "USER"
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vY3JlYXRlVXNlci50cyIsICIuLi8uLi8uLi9hcHBzeW5jL3Jlc29sdmVycy91c2VyVXRpbC50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxTQUFrQixZQUFZOzs7QUNFdkIsU0FBUyxVQUFVLFVBQThCO0FBQ3RELE1BQUksQ0FBQyxTQUFVLFFBQU87QUFHdEIsTUFBSSxTQUFTLE9BQU8sT0FBTyxTQUFTLFFBQVEsVUFBVTtBQUNwRCxXQUFPLFNBQVM7QUFBQSxFQUNsQjtBQUdBLE1BQUksU0FBUyxVQUFVLFNBQVMsT0FBTyxPQUFPLFNBQVMsUUFBUSxVQUFVO0FBQ3ZFLFdBQU8sU0FBUztBQUFBLEVBQ2xCO0FBR0EsTUFDRSxTQUFTLG1CQUNULE9BQU8sU0FBUyxnQkFBZ0IsUUFBUSxVQUN4QztBQUNBLFdBQU8sU0FBUyxnQkFBZ0I7QUFBQSxFQUNsQztBQUVBLFNBQU87QUFDVDs7O0FEckJPLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLFFBQU0sT0FBTyxJQUFJLFVBQVUsTUFBTSxLQUFLLEtBQUs7QUFDM0MsUUFBTSxFQUFFLE1BQU0sSUFBSSxJQUFJLFVBQVU7QUFDaEMsTUFBSSxFQUFFLEdBQUcsSUFBSSxJQUFJLFVBQVU7QUFFM0IsTUFBSSxDQUFDLEdBQUksTUFBSyxVQUFVLElBQUksUUFBUTtBQUVwQyxRQUFNLEtBQUssUUFBUSxFQUFFO0FBQ3JCLFFBQU0sY0FBYyxZQUFZLEtBQUssWUFBWSxDQUFDO0FBRWxELFNBQU87QUFBQSxJQUNMLFdBQVc7QUFBQSxJQUNYLGVBQWU7QUFBQSxNQUNiO0FBQUEsUUFDRSxPQUFPLElBQUksSUFBSTtBQUFBLFFBQ2YsV0FBVztBQUFBLFFBQ1gsS0FBSyxLQUFLLFNBQVMsWUFBWSxFQUFFLElBQUksYUFBYSxJQUFJLFlBQVksQ0FBQztBQUFBLFFBQ25FLGlCQUFpQixLQUFLLFNBQVMsWUFBWSxFQUFFLEdBQUcsQ0FBQztBQUFBLFFBQ2pELFdBQVc7QUFBQSxNQUNiO0FBQUEsTUFDQTtBQUFBLFFBQ0UsT0FBTyxJQUFJLElBQUk7QUFBQSxRQUNmLFdBQVc7QUFBQSxRQUNYLEtBQUssS0FBSyxTQUFTLFlBQVksRUFBRSxJQUFJLElBQUksR0FBRyxDQUFDO0FBQUEsUUFDN0MsaUJBQWlCLEtBQUssU0FBUyxZQUFZO0FBQUEsVUFDekM7QUFBQSxVQUNBLElBQUk7QUFBQSxVQUNKO0FBQUEsVUFDQTtBQUFBLFVBQ0EsTUFBTTtBQUFBLFFBQ1IsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGO0FBRU8sU0FBUyxTQUFTLEtBQWM7QUFDckMsU0FBTyxJQUFJLE9BQU8sTUFBTSxDQUFDO0FBQzNCOyIsCiAgIm5hbWVzIjogW10KfQo=
