# Nuvacure Consult — Test Plan

## Executive Summary
The target under test is the Nuvacure Consult landing/login page at https://nuvacure.vercel.app/. The page provides an access portal for users to log in, toggle theme, and navigate to forgotten password flow. This test plan focuses on the authentication entry points, UI controls (theme toggle, system status), input validation, navigation, and basic accessibility/responsiveness checks.

Assumptions
- Tests start from a fresh browser state (no cached session, cookies, or localStorage).
- Base URL: `https://nuvacure.vercel.app/`
- Test accounts may or may not exist; where credentials are required, the environment will provide valid test credentials.

Success Criteria
- Login flow accepts valid credentials and proceeds to an authenticated view (or returns a success status).
- Invalid inputs produce appropriate validation or error messages.
- UI controls (theme toggle, forgot password link) navigate or change state as expected.

Failure Conditions
- Page fails to load or returns server error.
- Critical UI elements (login inputs, login button) are not present or not interactive.

---

## Observed Interactive Elements (for reference)
- Buttons/links:
  - `Toggle theme` (button)
  - `Forgot password?` (link → `/forgot-password`)
  - `Login` (button)
  - An additional icon button (password visibility toggle)
- Inputs:
  - Email input (placeholder: `user@nuvacure.health`, type: `email`)
  - Password input (placeholder: `••••••••••`, type: `password`)
- There is one login form containing the above inputs and buttons.

---

## Test Scenarios
Each scenario includes: assumptions (fresh state), numbered steps, expected results, success criteria, and failure conditions. Scenarios are independent and can be run in any order.

### 1. Happy Path — Successful Login
Assumptions: Valid test user exists with provided credentials.

Steps:
1. Navigate to `https://nuvacure.vercel.app/`.
2. Verify page title contains "Nuvacure Consult".
3. Enter a valid email in the `User ID / Email` field.
4. Enter the corresponding valid password in the `Password` field.
5. Click the `Login` button.

Expected Results:
- The login request is sent and a successful response or redirect occurs.
- The application navigates to an authenticated/dashboard page (or shows a logged-in state).
- No client-side validation errors are shown.

Success Criteria: Authenticated page loads, or UI shows logged-in state within 5s.
Failure Conditions: Error message shown or no transition after 10s.

---

### 2. Negative — Empty Fields
Assumptions: Start with blank inputs.

Steps:
1. Navigate to the homepage.
2. Leave `User ID / Email` and `Password` empty.
3. Click `Login`.

Expected Results:
- Client-side validation triggers (inline messages or form-level error).
- No network call with empty payload is accepted by server (if client-side prevents it).

Success Criteria: Validation messages appear for required fields.
Failure Conditions: Form submits and server returns success for empty credentials.

---

### 3. Negative — Invalid Credentials
Assumptions: Use syntactically valid but incorrect credentials.

Steps:
1. Navigate to the homepage.
2. Enter `invalid@example.com` in the email field.
3. Enter `WrongPassword123` in the password field.
4. Click `Login`.

Expected Results:
- Server returns an authentication error.
- UI displays an appropriate error message (e.g., "Invalid credentials").

Success Criteria: Error message shown and user remains on login page.
Failure Conditions: Silent failure or successful login with wrong credentials.

---

### 4. Forgot Password Navigation
Assumptions: User is unauthenticated on the login page.

Steps:
1. Navigate to the homepage.
2. Click the `Forgot password?` link.

Expected Results:
- Browser navigates to `/forgot-password`.
- Forgot password page displays an email input and submit control.

Success Criteria: Navigation completes and forgot-password UI elements are present.
Failure Conditions: Link is broken or leads to 404.

---

### 5. Password Visibility Toggle
Assumptions: Password input and its visibility toggle are present.

Steps:
1. Navigate to the homepage.
2. Type a sample password into the password field.
3. Click the password visibility toggle icon/button.

Expected Results:
- The password input `type` toggles between `password` and `text`.
- Toggling does not clear the input value.

Success Criteria: Password revealed/hidden accordingly.
Failure Conditions: Input cleared or toggle has no effect.

---

### 6. Theme Toggle (UI state)
Assumptions: Page provides a `Toggle theme` control.

Steps:
1. Navigate to the homepage.
2. Click the `Toggle theme` button.
3. Observe UI color/background changes.
4. Click again to toggle back.

Expected Results:
- Visual theme changes (light/dark or similar).
- Theme preference may persist across reloads (optional check).

Success Criteria: Theme toggles visibly and consistently.
Failure Conditions: No visual change or broken styles after toggle.

---

### 7. System Status Display
Assumptions: Page displays a `SYSTEM STATUS: ONLINE` element.

Steps:
1. Navigate to the homepage.
2. Verify `SYSTEM STATUS: ONLINE` text is visible.

Expected Results:
- Status is displayed; if backend supports health API, it matches expected state.

Success Criteria: Status element present and readable.
Failure Conditions: Missing or gibberish text.

---

### 8. Accessibility Basics
Assumptions: Page loads with visible UI controls.

Steps:
1. Verify all interactive elements have accessible names (buttons/links/inputs).
2. Ensure form inputs have associated labels or placeholders.
3. Attempt keyboard navigation: Tab through inputs, toggle theme, and activate login with Enter.

Expected Results:
- Keyboard focus moves logically and all controls are operable by keyboard.
- No critical ARIA violations for required login flow.

Success Criteria: Keyboard-only flow can reach and operate `Login` and `Forgot password`.
Failure Conditions: Controls not reachable or not operable via keyboard.

---

### 9. Responsive — Mobile Layout
Assumptions: Responsive CSS should adapt to small viewports.

Steps:
1. Emulate a mobile viewport (e.g., 375x812).
2. Load the homepage.
3. Ensure login form and essential controls are visible and operable.

Expected Results:
- Inputs and buttons fit viewport, are legible and tappable.

Success Criteria: No horizontal scrolling required; inputs tappable.
Failure Conditions: Layout breaks or elements overlap.

---

## Test Data and Notes
- Use a valid test user credential set provided by the environment for scenario 1.
- For negative tests, use clearly invalid credentials.
- Rate-limit tests that attempt repeated login to avoid lockouts.

## Next Steps / Automation Hints
- Convert each scenario to Playwright tests using a `LoginPage` page-object (locators: email input, password input, toggle, forgot link, login button).
- Add network request interceptions to assert login request payloads and server responses.
- Add retries or waits for animations (use `page.waitForURL` after login redirect).

---

Prepared by: QA Automation — Playwright planner
Date: 2025-12-16
