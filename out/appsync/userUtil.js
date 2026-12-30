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
export {
  getUserId
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vYXBwc3luYy9yZXNvbHZlcnMvdXNlclV0aWwudHMiXSwKICAibWFwcGluZ3MiOiAiO0FBRU8sU0FBUyxVQUFVLFVBQThCO0FBQ3RELE1BQUksQ0FBQyxTQUFVLFFBQU87QUFHdEIsTUFBSSxTQUFTLE9BQU8sT0FBTyxTQUFTLFFBQVEsVUFBVTtBQUNwRCxXQUFPLFNBQVM7QUFBQSxFQUNsQjtBQUdBLE1BQUksU0FBUyxVQUFVLFNBQVMsT0FBTyxPQUFPLFNBQVMsUUFBUSxVQUFVO0FBQ3ZFLFdBQU8sU0FBUztBQUFBLEVBQ2xCO0FBR0EsTUFDRSxTQUFTLG1CQUNULE9BQU8sU0FBUyxnQkFBZ0IsUUFBUSxVQUN4QztBQUNBLFdBQU8sU0FBUyxnQkFBZ0I7QUFBQSxFQUNsQztBQUVBLFNBQU87QUFDVDsiLAogICJuYW1lcyI6IFtdCn0K
