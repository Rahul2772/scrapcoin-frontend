// While pickups are paused the site runs with no backend and no Supabase:
// booking, login, My Bookings and admin are switched off and WhatsApp is
// the only way to reach us. To reopen, bring the backend and Supabase back
// first, then set this to false and redeploy.
export const OPERATIONS_PAUSED = true;

export const PAUSED_TITLE = "Pickups are paused for now";
export const PAUSED_MESSAGE =
  "We're not taking bookings right now. Message us on WhatsApp and we'll get back to you.";

/** Pages that need the backend or Supabase; they show the paused page instead */
export const needsBackend = (pathname: string) =>
  /^\/(login|register|my-bookings|admin)(\/|$)/.test(pathname);
