import { util, Context } from "@aws-appsync/utils";

/* ============================================================
   Query (Query operation)
   ============================================================ */

export interface DynamoQueryRequest {
  operation: "Query";
  index?: string;
  query: {
    expression: string;
    expressionValues: Record<string, any>;
  };
  limit: number;
  nextToken?: string | null;
}

export interface QueryDynamoParams {
  ctx: Context;
  index?: string;
  pk: string;
  skPrefix?: string;
  limitDefault?: number;
}

/**
 * Build a DynamoDB Query request.
 * Query auto-marshals values — raw JS values are allowed.
 */
export function queryDynamo({
  ctx,
  index,
  pk,
  skPrefix,
  limitDefault = 50
}: QueryDynamoParams): DynamoQueryRequest {
  const limit = ctx.args.limit ?? limitDefault;

  const req: DynamoQueryRequest = {
    operation: "Query",
    query: {
      expression: "PK = :pk",
      expressionValues: { ":pk": pk }
    },
    limit,
    nextToken: ctx.args.nextToken
  };

  if (index) {
    req.index = index;
  }

  if (skPrefix) {
    req.query.expression += " AND begins_with(SK, :sk)";
    req.query.expressionValues[":sk"] = skPrefix;
  }

  return req;
}

/**
 * Extracts DynamoDB Query results safely.
 */
export function safeResponse<T = any>(
  ctx: Context
): { items: T[]; nextToken: string | null } {
  const result = ctx.prev?.result;

  if (!result) {
    util.error("Empty result from DynamoDB", "InternalError");
  }

  return {
    items: Array.isArray(result.items) ? (result.items as T[]) : [],
    nextToken: result.nextToken ?? null
  };
}

/* ============================================================
   GetItem
   ============================================================ */

export interface DynamoGetItemRequest {
  operation: "GetItem";
  key: Record<string, any>;
}

export interface GetItemParams {
  pk: string;
  sk: string;
}

/**
 * Build a DynamoDB GetItem request.
 * GetItem auto-marshals keys — raw JS values are allowed.
 */
export function getItem({ pk, sk }: GetItemParams): DynamoGetItemRequest {
  return {
    operation: "GetItem",
    key: { PK: pk, SK: sk }
  };
}

/**
 * Extract a single DynamoDB item safely.
 */
export function safeGetItem<T = any>(ctx: Context): T {
  const result = ctx.prev?.result;

  if (!result) {
    util.error("Empty result from DynamoDB", "InternalError");
  }

  return result as T;
}

/* ============================================================
   PutItem
   ============================================================ */

export interface DynamoPutItemRequest {
  operation: "PutItem";
  key: Record<string, any>;
  attributeValues: Record<string, any>;
  condition?: string;
}

export interface PutItemParams {
  pk: string;
  sk: string;
  values: Record<string, any>;
  condition?: string;
}

/**
 * Build a DynamoDB PutItem request.
 * Must marshal keys + values manually.
 */
export function putItem({
  pk,
  sk,
  values,
  condition
}: PutItemParams): DynamoPutItemRequest {
  return {
    operation: "PutItem",
    key: util.dynamodb.toMapValues({ PK: pk, SK: sk }),
    attributeValues: util.dynamodb.toMapValues(values),
    condition
  };
}

/* ============================================================
   UpdateItem (Auto Expression Builder)
   ============================================================ */

export interface DynamoUpdateItemRequest {
  operation: "UpdateItem";
  key: Record<string, any>;
  update: {
    expression: string;
    expressionNames: Record<string, string>;
    expressionValues: Record<string, any>;
  };
}

export interface UpdateItemParams {
  pk: string;
  sk: string;
  values: Record<string, any>;
}

/**
 * Build a DynamoDB UpdateItem request.
 * Must marshal keys + expressionValues manually.
 */
export function updateItem({
  pk,
  sk,
  values
}: UpdateItemParams): DynamoUpdateItemRequest {
  const expressionNames: Record<string, string> = {};
  const rawExpressionValues: Record<string, any> = {};
  const sets: string[] = [];
  const removes: string[] = [];

  for (const [key, value] of Object.entries(values)) {
    const name = `#${key}`;
    const val = `:${key}`;

    expressionNames[name] = key;

    if (value === null || value === undefined) {
      removes.push(name);
    } else {
      sets.push(`${name} = ${val}`);
      rawExpressionValues[val] = value;
    }
  }

  let expression = "";
  if (sets.length > 0) expression += `SET ${sets.join(", ")}`;
  if (removes.length > 0) {
    if (expression.length > 0) expression += " ";
    expression += `REMOVE ${removes.join(", ")}`;
  }

  if (!expression) {
    util.error("No valid update expression generated", "BadRequest");
  }

  return {
    operation: "UpdateItem",
    key: util.dynamodb.toMapValues({ PK: pk, SK: sk }),
    update: {
      expression,
      expressionNames,
      expressionValues: util.dynamodb.toMapValues(rawExpressionValues)
    }
  };
}

/* ============================================================
   DeleteItem
   ============================================================ */

export interface DynamoDeleteItemRequest {
  operation: "DeleteItem";
  key: Record<string, any>;
}

export interface DeleteItemParams {
  pk: string;
  sk: string;
}

/**
 * Build a DynamoDB DeleteItem request.
 * Must marshal keys manually.
 */
export function deleteItem({
  pk,
  sk
}: DeleteItemParams): DynamoDeleteItemRequest {
  return {
    operation: "DeleteItem",
    key: util.dynamodb.toMapValues({ PK: pk, SK: sk })
  };
}

/* ============================================================
   TransactWriteItems
   ============================================================ */

export interface DynamoTransactWriteItem {
  operation: "PutItem" | "UpdateItem" | "DeleteItem";
  key: Record<string, any>;
  attributeValues?: Record<string, any>;
  update?: {
    expression: string;
    expressionValues: Record<string, any>;
  };
  condition?: string;
}

export interface DynamoTransactWriteRequest {
  operation: "TransactWriteItems";
  transactItems: DynamoTransactWriteItem[];
}

/**
 * Build a DynamoDB TransactWriteItems request.
 * Must marshal keys + values manually.
 */
export function transactWrite(
  items: DynamoTransactWriteItem[]
): DynamoTransactWriteRequest {
  const marshaledItems = items.map((item) => {
    const marshaled: DynamoTransactWriteItem = {
      ...item,
      key: util.dynamodb.toMapValues(item.key)
    };

    if (item.attributeValues) {
      marshaled.attributeValues = util.dynamodb.toMapValues(item.attributeValues);
    }

    if (item.update) {
      marshaled.update = {
        expression: item.update.expression,
        expressionValues: util.dynamodb.toMapValues(item.update.expressionValues)
      };
    }

    return marshaled;
  });

  return {
    operation: "TransactWriteItems",
    transactItems: marshaledItems
  };
}
