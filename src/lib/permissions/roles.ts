export const platformRoles = [
  "organization_owner",
  "property_manager",
  "front_desk",
  "content_editor",
] as const;

export type PlatformRole = (typeof platformRoles)[number];

export const permissionModelStatus = "not-implemented" as const;
