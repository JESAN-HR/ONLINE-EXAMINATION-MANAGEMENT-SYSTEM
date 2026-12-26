# OEMS for Netlify

This folder is a standalone application. It contains the redesigned dashboard, a username and password login wall, the original 32 questions and eight exam templates. The backend uses a Netlify Function and private Netlify Blobs storage. No ChatGPT account, external MySQL server, or PHP environment is required. This version starts with no user accounts or student results.

## Run locally

With Node.js 22.13 or newer and npm installed, open a terminal in this folder.

```sh
npm ci
npm test
npm run dev
```

Visit http://127.0.0.1:4192 in your browser. The local preview uses in-memory storage. Stopping it clears its test accounts and data. The preview only listens on this computer.

## Publish from your personal Netlify account

1. Put the contents of this folder in a Git repository you control. Include package-lock.json and netlify.toml. Exclude node_modules, .netlify and all local environment files.
2. Import the repository in Netlify. If you instead keep this directory inside the semester project, set the base directory to netlify-app. If this directory is the repository root, leave the base directory blank.
3. Use the included netlify.toml. The build command is npm test, the publish folder is public and the functions directory is netlify/functions. Choose Node.js 22.13 or newer. The function uses the site's default Netlify Blobs credentials. No manually supplied secrets are required.
4. Deploy, create a fresh instructor account, and check sign-out and sign-in. Use a second browser profile for a student account and verify a submitted score appears for the instructor.

Use a Git-based build or the authenticated Netlify CLI. Dragging only the public files into Netlify Drop omits the login and exam backend. Check the usage limits in the personal account before sharing widely.

## Using the portal

- Create a student or instructor account. Passwords need at least eight characters. The server stores a salted scrypt hash and uses an HttpOnly session cookie valid for 12 hours.
- Practice mode is private to each account. Switching roles in practice mode cannot grant privileges in shared classrooms.
- An instructor can select Classrooms, create a classroom and manage it as its admin. Activate a draft under Exams or create an exam with a schedule and attempt limit. Share the invitation link from Users with intended students.
- Students open the link, sign in or register, and join the classroom. Results are visible to the student and authorized staff. A class admin can promote a member to instructor.
- This is a small-class practice project. There is no email recovery, proctoring or automated retention policy. Graded attempts show correct answers, including before retakes. Use new questions for assessments. Class limits are 100 members, 100 exams, 300 questions and 900,000 serialized characters. Monitor usage and keep backups before relying on it for real records.
