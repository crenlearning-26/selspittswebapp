export const ADMIN_EMAILS = ["crenlearning@gmail.com", "dubeune@gmail.com"];

export function isAdminUser(user) {
  if (!user || !user.email) {
    return false;
  }
  return ADMIN_EMAILS.includes(user.email.trim().toLowerCase());
}
