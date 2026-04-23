export type Permission = string;

export type CurrentUser = {
  id: string;
  email: string;
  role: string;
  permissions: Permission[];
};