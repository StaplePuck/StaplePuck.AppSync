import { Context } from "@aws-appsync/utils";

export function request(ctx: Context) {
  const { id, isPaid } = ctx.arguments.input;

  return {
    operation: "UpdateItem",
    key: { PK: `FANTASYTEAM#${id}`, SK: `FANTASYTEAM#${id}` },
    update: {
      expression: "SET isPaid = :isPaid",
      expressionValues: { ":isPaid": isPaid },
    },
  };
}

export function response(ctx: Context) {
  return ctx.result;
}