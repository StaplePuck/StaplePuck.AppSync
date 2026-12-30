// appsync/resolvers/Mutation/updateUser.ts
function request(ctx) {
  const { email, receiveEmails, receiveNotifications, receiveNegativeNotifications } = ctx.arguments.input;
  const id = ctx.identity.sub;
  return {
    operation: "UpdateItem",
    key: { PK: `USER#${id}`, SK: `USER#${id}` },
    update: {
      expression: "SET email = :email, receiveEmails = :receiveEmails, receiveNotifications = :receiveNotifications, receiveNegativeNotifications = :receiveNegativeNotifications",
      expressionValues: {
        ":email": email,
        ":receiveEmails": receiveEmails,
        ":receiveNotifications": receiveNotifications,
        ":receiveNegativeNotifications": receiveNegativeNotifications
      }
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvTXV0YXRpb24vdXBkYXRlVXNlci50cyJdLAogICJtYXBwaW5ncyI6ICI7QUFFTyxTQUFTLFFBQVEsS0FBYztBQUNwQyxRQUFNLEVBQUUsT0FBTyxlQUFlLHNCQUFzQiw2QkFBNkIsSUFBSSxJQUFJLFVBQVU7QUFDbkcsUUFBTSxLQUFLLElBQUksU0FBUztBQUV4QixTQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUEsSUFDWCxLQUFLLEVBQUUsSUFBSSxRQUFRLEVBQUUsSUFBSSxJQUFJLFFBQVEsRUFBRSxHQUFHO0FBQUEsSUFDMUMsUUFBUTtBQUFBLE1BQ04sWUFDRTtBQUFBLE1BQ0Ysa0JBQWtCO0FBQUEsUUFDaEIsVUFBVTtBQUFBLFFBQ1Ysa0JBQWtCO0FBQUEsUUFDbEIseUJBQXlCO0FBQUEsUUFDekIsaUNBQWlDO0FBQUEsTUFDbkM7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGO0FBRU8sU0FBUyxTQUFTLEtBQWM7QUFDckMsU0FBTyxJQUFJO0FBQ2I7IiwKICAibmFtZXMiOiBbXQp9Cg==
