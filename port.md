# running stamprly locally

this guide explains how to set up and run stamprly on your local machine for development.

## prerequisites

you need these installed:
- node.js 18 or higher
- npm or yarn
- postgres database (local or remote)

## installation steps

### 1. clone and install dependencies

```bash
cd apps/web
npm install
```

### 2. environment setup

create a `.env` file in the `/apps/web` directory:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/stamprly
AUTH_SECRET=your-random-secret-key-here
AUTH_URL=http://localhost:3000
```

generate a secure random string for `AUTH_SECRET`:
```bash
openssl rand -base64 32
```

### 3. database setup

run the schema creation:
- open your postgres client
- execute the sql schema from the database creation (see database documentation)
- alternatively, use a migration tool if you have one set up

### 4. start development server

```bash
npm run dev
```

the app will be available at `http://localhost:3000`

## project structure

```
/apps/web/src/
  /app/
    /api/           # backend routes and functions
    /dashboard/     # authenticated creator dashboard
    page.jsx        # landing page
  /utils/           # shared utilities
```

## common tasks

### adding a new api route

create a file in `/apps/web/src/app/api/<route-name>/route.js`

```javascript
import sql from "@/app/api/utils/sql";

export async function GET(request) {
  const data = await sql`SELECT * FROM table_name`;
  return Response.json({ data });
}
```

### adding a new page

create a file in `/apps/web/src/app/<route-name>/page.jsx`

```javascript
export default function PageName() {
  return <div>your page content</div>;
}
```

## building for production

```bash
npm run build
```

this creates an optimized production build in the `.next` or `dist` folder depending on your setup.

## deployment

the app can be deployed to any platform that supports node.js applications:
- vercel (recommended for this stack)
- netlify
- railway
- fly.io
- self-hosted server with nginx/apache

environment variables must be set in your deployment platform's settings.

## troubleshooting

### database connection fails

- verify your `DATABASE_URL` is correct
- check that postgres is running
- ensure the database exists

### port already in use

change the port in your start command:
```bash
PORT=3001 npm run dev
```

### module not found errors

delete `node_modules` and reinstall:
```bash
rm -rf node_modules
npm install
```
