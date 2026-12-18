# ChainHub

ChainHub lets you create a customizable public page to share your important links from one place.

**Live website:** [akhil-chainhub.vercel.app](https://akhil-chainhub.vercel.app)

## Features

- Create and customize a public profile page.
- Add, edit, and organize links and buttons.
- Sign in with Google.
- View click analytics for your links.
- Upload a profile image.

## Tech stack

- Next.js 15 and React 18
- Tailwind CSS
- MongoDB with Mongoose
- NextAuth.js with Google sign-in
- Amazon S3-compatible image storage
- Recharts for analytics

## Run locally

You need Node.js 18.18 or newer and Yarn.

1. Install dependencies:

   ```bash
   yarn install
   ```

2. Create a `.env.local` file in the project root and configure the environment variables below. Keep this file private; do not commit credentials.

   ```text
   MONGO_URI=
   NEXTAUTH_SECRET=
   NEXTAUTH_URL=http://localhost:3000
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=
   BUCKET_NAME=
   S3_ACCESS_KEY=
   S3_SECRET_ACCESS_KEY=
   ```

   Configure Google OAuth with the callback URL `http://localhost:3000/api/auth/callback/google` for local development. In production, set `NEXTAUTH_URL` to your deployed domain and configure its Google OAuth callback URL in Google Cloud.

3. Start the development server:

   ```bash
   yarn dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Build and lint

```bash
yarn build
yarn lint
```

## Deploy

The site is deployed on Vercel. Add the required environment variables in the Vercel project settings before deploying; never commit secrets to the repository.
