# Punchkard TODO

## Branding & Setup
- [x] Generate app logo
- [x] Configure theme colors (navy + orange brand)
- [x] Update app.config.ts with branding

## Navigation & Structure
- [x] Worker tab bar (Home, Browse, My Shifts, Messages, Profile)
- [x] Employer tab bar (Home, Post Shift, Manage, Messages, Account)
- [x] Role-based navigation switching
- [x] Shared icon mappings in icon-symbol.tsx

## Onboarding & Auth
- [x] Splash screen
- [x] Welcome carousel (3 slides)
- [x] Role selection screen
- [x] Login screen (email/password + social)
- [x] Worker sign-up flow (4 steps: personal info, skills, availability, verification)
- [x] Employer sign-up flow (3 steps: business info, location, confirmation)
- [x] Forgot password flow (email, code, reset, success)

## Worker Screens
- [x] Worker Dashboard (earnings, upcoming shifts, recommendations, Available Now)
- [x] Browse Shifts (list view with search + filters)
- [x] Browse Shifts (map view with pins + horizontal scroll)
- [x] Shift Detail screen
- [x] Apply to Shift flow
- [x] My Shifts (Upcoming tab)
- [x] My Shifts (In Progress tab)
- [x] My Shifts (Completed tab)
- [x] My Shifts (Cancelled tab)
- [x] Clock In screen (geofence)
- [x] Active Shift screen (timer, breaks)
- [x] Clock Out screen (summary + rating)
- [x] Earnings & Payments screen (weekly chart, payment history, cashout)
- [x] Worker Profile screen
- [x] Ratings & Reviews screen (rating breakdown, review list)

## Employer Screens
- [x] Employer Dashboard (postings, fill rates, spending, alerts)
- [x] Post Shift wizard (7 steps)
- [x] Manage Postings (Active/Drafts/Templates/Past)
- [x] Applicant Review screen (accept/decline with profile preview)
- [x] Active Shift Monitoring (live worker tracking)
- [x] Worker Profile (employer view with hire/favorite actions)
- [x] Payments & Billing (invoices, payment methods, spending chart)
- [x] Favorites & Team Management (favorite workers, teams)

## Messaging & Notifications
- [x] Conversations list screen
- [x] Chat screen (bubbles, attachments, quick responses)
- [x] Notifications list screen

## Settings
- [x] Settings screen (account, notifications, privacy, support)
- [x] Edit Profile screen

## Authentication (Backend)
- [x] OAuth login integration (Manus Account)
- [x] Auth screen with OAuth + email/password + social buttons
- [x] Demo mode skip option
- [x] Navigation wiring (auth → signup flows, forgot password)

## App Renaming
- [x] Research unique, available app name
- [x] Update app.config.ts with new name
- [x] Update all in-app references to old name
- [x] Generate new logo if needed
- [x] Save checkpoint with new branding

## Rebrand to Punchkard
- [x] Generate new Punchkard logo
- [x] Update app.config.ts with Punchkard name and logo
- [x] Update all in-app references from GigFlo to Punchkard
- [x] Update design.md and todo.md headers
- [x] Save checkpoint with Punchkard branding
