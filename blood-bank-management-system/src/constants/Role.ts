export const Role = {
  ADMIN: "ADMIN",
  DONOR: "DONOR",
  HOSPITAL: "HOSPITAL",
} as const;

export type Role = (typeof Role)[keyof typeof Role];