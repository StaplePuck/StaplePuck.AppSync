// appsync/resolvers/Mutation/updateFantasyTeamPayment.ts
function request(ctx) {
  const { id, isPaid } = ctx.arguments.input;
  return {
    operation: "UpdateItem",
    key: { PK: `FANTASYTEAM#${id}`, SK: `FANTASYTEAM#${id}` },
    update: {
      expression: "SET isPaid = :isPaid",
      expressionValues: { ":isPaid": isPaid }
    }
  };
}
function response(ctx) {
  return ctx.result;
}
export {
  request,
  response
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vdXBkYXRlRmFudGFzeVRlYW1QYXltZW50LnRzIl0sCiAgIm1hcHBpbmdzIjogIjtBQUVPLFNBQVMsUUFBUSxLQUFjO0FBQ3BDLFFBQU0sRUFBRSxJQUFJLE9BQU8sSUFBSSxJQUFJLFVBQVU7QUFFckMsU0FBTztBQUFBLElBQ0wsV0FBVztBQUFBLElBQ1gsS0FBSyxFQUFFLElBQUksZUFBZSxFQUFFLElBQUksSUFBSSxlQUFlLEVBQUUsR0FBRztBQUFBLElBQ3hELFFBQVE7QUFBQSxNQUNOLFlBQVk7QUFBQSxNQUNaLGtCQUFrQixFQUFFLFdBQVcsT0FBTztBQUFBLElBQ3hDO0FBQUEsRUFDRjtBQUNGO0FBRU8sU0FBUyxTQUFTLEtBQWM7QUFDckMsU0FBTyxJQUFJO0FBQ2I7IiwKICAibmFtZXMiOiBbXQp9Cg==
