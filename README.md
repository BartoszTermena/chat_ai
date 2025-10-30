This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Instalation

Install packages

```bash
npm install

npx prisma generate

## API KEYS
To make app work properly, you need to add your API keys to the .env file:

DATABASE_URL="file:./dev.db"
JWT_SECRET="supersecret"
OPENAI_API_KEY=your_api_key_here

## creating user
If you want to create a test user, run the following command in your terminal:

npx tsx prisma/seed.ts

This will execute the seed script and insert a predefined test user into your database. 
test@example.com
password123

To view all users currently stored in the database, use:

npx prisma studio

This command will open Prisma Studio in your browser, where you can easily browse and edit your data.

Alternatively, you can register a new user manually by using the Register page in the application’s frontend interface.

## Getting Started
Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

