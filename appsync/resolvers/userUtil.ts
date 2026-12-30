import { Identity } from "@aws-appsync/utils";

export function getUserId(identity: any): string | null {
  if (!identity) return null;

  // Cognito / OIDC: identity.sub
  if (identity.sub && typeof identity.sub === "string") {
    return identity.sub;
  }

  // Some OIDC providers: issuer + sub
  if (identity.issuer && identity.sub && typeof identity.sub === "string") {
    return identity.sub;
  }

  // Lambda authorizer: identity.resolverContext.sub
  if (
    identity.resolverContext &&
    typeof identity.resolverContext.sub === "string"
  ) {
    return identity.resolverContext.sub;
  }

  return null;
}

