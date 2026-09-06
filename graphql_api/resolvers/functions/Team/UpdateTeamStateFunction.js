import { util } from '@aws-appsync/utils';

export function request(ctx) {  
  const { seasonId, teamId, gameState } = ctx.arguments.input;
  const PK = `SEASON#${seasonId}`;
  const SK = `TEAM#${teamId}`;

  return {
    operation: 'UpdateItem',
    key: util.dynamodb.toMapValues({ PK, SK }),
    update: {
      expression: 'SET gameState = :gameState',
      expressionValues: util.dynamodb.toMapValues({ ':gameState': gameState }),
    },
  };
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  return ctx.result;
}
