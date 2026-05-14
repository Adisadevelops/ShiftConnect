# Punchkard — Mobile App Interface Design

## Brand Identity

- **Primary Color**: #1E3A5F (Deep Navy Blue — trust, professionalism)
- **Secondary/Accent**: #FF6B35 (Vibrant Orange — energy, action, urgency)
- **Success**: #22C55E (Green — confirmed, clocked in, verified)
- **Warning**: #F59E0B (Amber — pending, attention needed)
- **Error**: #EF4444 (Red — cancelled, no-show, failed)
- **Background**: #FFFFFF (Light) / #0F172A (Dark)
- **Surface**: #F8FAFC (Light) / #1E293B (Dark)
- **Foreground**: #0F172A (Light) / #F8FAFC (Dark)
- **Muted**: #64748B (Light) / #94A3B8 (Dark)
- **Border**: #E2E8F0 (Light) / #334155 (Dark)

## Typography

- Headings: System font (SF Pro / Roboto), Bold
- Body: System font, Regular
- Captions: System font, Medium, smaller size

## Screen List (Mobile Portrait 9:16)

### Onboarding & Auth
1. **Splash Screen** — App logo centered, brand background
2. **Welcome Carousel** — 3 slides (Find Shifts, Earn on Schedule, Get Paid Fast)
3. **Role Selection** — Two cards: "Find Work" / "Hire Workers"
4. **Login** — Email/password + social sign-in + biometric
5. **Forgot Password** — Email → OTP → Reset → Confirmation

### Worker Sign-Up (7 steps)
6. **Account Creation** — Email, password, social sign-in
7. **Personal Info** — Photo, name, DOB, phone OTP
8. **Skills & Experience** — Multi-select skill tags with levels
9. **Availability** — 7×4 grid (days × time blocks)
10. **Document Verification** — ID front/back upload
11. **Payment Setup** — Bank/debit via Stripe Connect
12. **Onboarding Complete** — Checklist summary + CTA

### Employer Sign-Up (6 steps)
13. **Account Creation** — Business email, password, SSO
14. **Business Profile** — Logo, name, industry, EIN
15. **Location Setup** — Add locations with geofence
16. **Billing Setup** — Credit card or ACH
17. **Team Setup** — Invite members with roles
18. **Verification** — Business license + insurance upload

### Worker App (Tab Bar: Home, Browse, My Shifts, Messages, Profile)
19. **Worker Dashboard (Home)** — Earnings, upcoming shifts, recommendations, Available Now toggle
20. **Browse Shifts (List View)** — Search, filters, sort, shift cards
21. **Browse Shifts (Map View)** — Map pins + bottom sheet list
22. **Shift Detail** — Full shift info, requirements checklist, apply button
23. **Apply to Shift** — Summary, cover note, submit
24. **My Shifts — Upcoming** — Accepted shifts with countdown
25. **My Shifts — In Progress** — Active shift with clock controls
26. **My Shifts — Completed** — Past shifts with earnings + ratings
27. **My Shifts — Cancelled** — Cancelled shifts with reasons
28. **Clock In** — Geofence verification + large clock-in button
29. **Active Shift** — Running timer, break controls, task checklist
30. **Clock Out** — Shift summary + rate employer
31. **Earnings & Payments** — Period selector, chart, transactions, cash out
32. **Worker Profile** — Photo, stats, skills, certs, history, reviews
33. **Edit Profile** — Editable fields
34. **Ratings & Reviews** — Overall rating, breakdown, review list

### Employer App (Tab Bar: Home, Post Shift, Manage, Messages, Account)
35. **Employer Dashboard** — Active postings, fill rates, spending, alerts
36. **Post Shift Step 1** — Role selection + description
37. **Post Shift Step 2** — Schedule (date, time, recurring)
38. **Post Shift Step 3** — Location selection
39. **Post Shift Step 4** — Compensation (rate, bonuses, tips)
40. **Post Shift Step 5** — Requirements (experience, certs, dress code)
41. **Post Shift Step 6** — Posting settings (instant/review, count, policy)
42. **Post Shift Step 7** — Review & Post summary
43. **Manage Postings** — Active, Drafts, Templates, Past tabs
44. **Applicant Review** — Filter/sort applicants, accept/decline
45. **Active Shift Monitoring** — Real-time worker status, timeline
46. **Worker Profile (Employer View)** — Reliability metrics, hire again
47. **Payments & Billing** — Invoices, breakdown, budget tools
48. **Favorites & Team** — Favorite workers, blocked, staff members

### Shared Screens
49. **Messages List** — Conversations with filters
50. **Chat** — Bubbles, attachments, shift context, quick responses
51. **Notifications** — Grouped notification list
52. **Settings** — Account, notifications, privacy, support, logout

## Primary Content & Functionality Per Screen

| Screen | Content | Key Functionality |
|--------|---------|-------------------|
| Worker Dashboard | Earnings card, upcoming shifts (max 2), recommended shifts carousel, quick stats | Toggle Available Now, pull-to-refresh |
| Browse Shifts | Shift cards (logo, role, pay, time, distance, tags) | Search, filter panel, list/map toggle, infinite scroll |
| Shift Detail | Employer info, role, schedule, pay, location map, dress code, requirements checklist | Apply / Accept & Confirm, share, report |
| My Shifts | Tab segments (Upcoming/In Progress/Completed/Cancelled) | Clock in/out, get directions, message employer, cancel |
| Earnings | Period summary, bar chart, transaction list, payout settings | Cash Out Now, change payout schedule |
| Worker Profile | Photo, stats row, skills list, certs, work history timeline, reviews | Edit profile, edit skills, add cert |
| Employer Dashboard | 3 metric boxes, fill rate %, today's shifts, spending card, alerts | Post a Shift CTA, view applicants |
| Post Shift | 7-step wizard with progress bar | Save draft, save template, post shift |
| Manage Postings | Posting cards with fill progress, applicant count | Edit, duplicate, cancel, boost, bulk select |
| Applicant Review | Applicant cards (photo, rating, match %, distance) | Accept, decline, auto-accept settings |
| Messages | Conversation rows (photo, name, preview, time, unread badge) | Search, filter, swipe archive |
| Chat | Message bubbles, shift context card, quick responses | Send text/photo/location, report, block |

## Key User Flows

### Worker: Find and Complete a Shift
1. Open app → Worker Dashboard
2. Tap "Browse" tab → Browse Shifts (list or map)
3. Apply filters (role, pay, distance) → View filtered results
4. Tap shift card → Shift Detail screen
5. Tap "Apply Now" → Apply screen → Submit
6. Receive notification "Application Accepted"
7. Shift appears in My Shifts → Upcoming
8. Day of shift: Arrive at location → Clock In (geofence verified)
9. Active Shift screen with timer running
10. Shift ends → Clock Out → Rate Employer
11. Payment calculated → Appears in Earnings

### Employer: Post and Fill a Shift
1. Open app → Employer Dashboard
2. Tap "Post a Shift" → 7-step wizard
3. Complete all steps → Review & Post
4. Shift goes live → Applicants start arriving
5. Notification "New Applicant" → Applicant Review
6. Review profiles → Accept workers
7. Day of shift → Active Shift Monitoring
8. Workers clock in/out → Shift completes
9. Payment auto-calculated → Invoice generated

### Onboarding: New Worker
1. Splash → Welcome Carousel (3 slides)
2. Role Selection → "Find Work"
3. Account Creation (email/password or social)
4. Personal Info (name, photo, DOB, phone OTP)
5. Skills & Experience (select tags + levels)
6. Availability (toggle time blocks)
7. Document Verification (upload ID)
8. Payment Setup (connect bank/card)
9. Onboarding Complete → Start Browsing

## Color Choices (Brand-Specific)

| Element | Color | Hex |
|---------|-------|-----|
| Primary buttons, active tab, links | Deep Navy | #1E3A5F |
| CTA buttons, urgent badges, boost | Vibrant Orange | #FF6B35 |
| Available Now toggle (on), verified badges, clocked in | Success Green | #22C55E |
| Pending status, verification in progress | Amber | #F59E0B |
| Cancelled, no-show, errors, decline | Error Red | #EF4444 |
| Earnings text, money amounts | Dark Green | #16A34A |
| Star ratings | Gold | #FBBF24 |
| Card backgrounds | Surface | #F8FAFC |
| Shift card distance badge | Light Blue | #DBEAFE |
| Instant Accept tag | Green pill | #DCFCE7 |
| Urgent tag | Red pill | #FEE2E2 |
| Bonus tag | Gold pill | #FEF3C7 |

## Layout Principles

- **Bottom tab bar**: 5 tabs for both worker and employer apps
- **Cards**: Rounded corners (12-16px), subtle shadow, white/surface background
- **Spacing**: 16px horizontal padding, 12-16px between cards
- **Touch targets**: Minimum 44×44pt for all interactive elements
- **Typography scale**: 28-32pt hero numbers, 20-24pt headings, 16pt body, 14pt captions
- **Status pills**: Small rounded badges with colored background + text
- **Progress bars**: Horizontal segmented bars for multi-step flows
- **Pull-to-refresh**: On all list/feed screens
- **Skeleton loading**: Gray placeholder rectangles matching content layout
