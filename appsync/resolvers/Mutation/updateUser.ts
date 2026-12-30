import { Context } from "@aws-appsync/utils";

export function request(ctx: Context) {
  const { email, receiveEmails, receiveNotifications, receiveNegativeNotifications } = ctx.arguments.input;
  const id = ctx.identity.sub;

  return {
    operation: "UpdateItem",
    key: { PK: `USER#${id}`, SK: `USER#${id}` },
    update: {
      expression:
        "SET email = :email, receiveEmails = :receiveEmails, receiveNotifications = :receiveNotifications, receiveNegativeNotifications = :receiveNegativeNotifications",
      expressionValues: {
        ":email": email,
        ":receiveEmails": receiveEmails,
        ":receiveNotifications": receiveNotifications,
        ":receiveNegativeNotifications": receiveNegativeNotifications,
      },
    },
  };
}

export function response(ctx: Context) {
  return ctx.result;
}