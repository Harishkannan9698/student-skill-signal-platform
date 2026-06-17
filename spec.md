# Specification

## Summary
**Goal:** Add Internet Identity authentication to the Student Skill Signal app, gating profile submission behind login and associating submitted profiles with the caller's principal.

**Planned changes:**
- Add a Login/Logout button in the app header (Layout.tsx) using the existing `useInternetIdentity` hook; display the authenticated principal or truncated ID when logged in
- Add a "My Profile" nav link in the header that is only visible to authenticated users, navigating to their profile or to /submit if none exists
- Gate the GitHub profile submission form on the Submit page behind authentication; unauthenticated users see a login prompt instead of the form
- Update the backend (main.mo) to store the caller's Principal with each profile submission, reject anonymous submissions, and expose a `getMyProfiles` query method
- Update React Query hooks (useQueries.ts) to use the authenticated actor for submissions and add a `useMyProfiles` hook for fetching the current user's own profiles

**User-visible outcome:** Users can log in with Internet Identity, submit GitHub profiles tied to their identity, view their own submitted profile via "My Profile" in the header, and log out — while unauthenticated users can still browse the leaderboard and public profiles but cannot submit.
