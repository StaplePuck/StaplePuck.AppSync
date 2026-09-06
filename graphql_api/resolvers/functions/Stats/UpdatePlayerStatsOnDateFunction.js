import { util } from '@aws-appsync/utils';

export function request(ctx) {  
  const { gameDate, seasonId, playerId, ...values } = ctx.arguments.input;
  const PK = `PLAYER#${playerId}`;
  const SK = `DATE#${gameDate}`;
  return dynamodbPutRequest({ key: { PK, SK }, values: { 
    ...values, 
    PK, 
    SK, 
    gameDate,
    seasonId, 
    playerId, 
    GSI1PK: `SEASON#${seasonId}`,
    GSI1SK: `PLAYER#${playerId}`,
    GSI2PK: `SEASON#${seasonId}`,
    GSI2SK: `DATE#${gameDate}`,
    type: "PLAYERSTATS" 
  } });
}

export function response(ctx) {
  if (ctx.error) {
    util.error(ctx.error.message, ctx.error.type);
  }
  
  return ctx.result;
}

function dynamodbPutRequest({ key, values }) {
  return {
    operation: 'PutItem',
    key: util.dynamodb.toMapValues(key),
    attributeValues: util.dynamodb.toMapValues(values)
  };
}