# DeadlinePilot — Verification Plan

This checklist defines the end-to-end checks required before the capstone is submitted. A check should be marked complete only after it has been run against the deployed build and its result recorded.

## 1. Authentication

- [ ] Register a new student account with valid details.
- [ ] Reject invalid email addresses and passwords shorter than the minimum length.
- [ ] Reject duplicate email registration with a clear message.
- [ ] Sign in with valid credentials.
- [ ] Reject an incorrect password without revealing whether the email exists.
- [ ] Confirm protected API routes reject requests without a valid token.
- [ ] Confirm sign-out clears the local session.

## 2. Course workflows

- [ ] Create a course with a name and course code.
- [ ] Confirm the course appears after refreshing the page.
- [ ] Confirm one student's courses are not visible to another student.
- [ ] Verify task/course relationships remain valid when a course is removed.

## 3. Task workflows

- [ ] Create an assignment, quiz, exam, project, and reading task.
- [ ] Validate required fields and reject invalid dates or unsupported priorities.
- [ ] Edit a task title, description, type, priority, due date, and course.
- [ ] Mark a task complete and then reopen it.
- [ ] Delete a task and confirm it remains deleted after refresh.
- [ ] Confirm one student cannot read, update, or delete another student's task.

## 4. Study planning

- [ ] Generate a plan when pending tasks exist.
- [ ] Confirm the plan is based on the signed-in student's pending database tasks.
- [ ] Confirm the built-in fallback works when no AI key is configured.
- [ ] Confirm AI provider failures return a useful fallback or error and do not expose credentials.
- [ ] Confirm the assistant does not claim to create calendar events unless that capability is implemented.

## 5. Quality and deployment

- [ ] Build the main client and portfolio with the production build scripts.
- [ ] Check the browser console for runtime errors.
- [ ] Test desktop, tablet, and mobile layouts.
- [ ] Verify environment variables are configured in the hosting provider.
- [ ] Confirm production uses a strong JWT_SECRET and a rotated database credential.
- [ ] Verify the deployed frontend can reach the deployed API over HTTPS.
- [ ] Capture screenshots of registration, dashboard, course/task workflows, and study planning.
- [ ] Record the date, environment, result, and any defect found for each executed test.