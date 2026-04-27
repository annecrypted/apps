# migrating stamprly to supabase

this guide provides a concrete, step-by-step plan for migrating stamprly from its current setup to supabase.

## why supabase

supabase provides:
- managed postgres database
- built-in authentication
- realtime subscriptions
- storage for file uploads
- edge functions for serverless logic
- automatic api generation

## current dependencies

### what stamprly currently uses

1. **database**: postgres via `@neondatabase/serverless`
2. **authentication**: custom auth system (future implementation)
3. **file storage**: uploadcare for images/files
4. **api routes**: node.js serverless functions
5. **email**: placeholder for transactional emails

## migration mapping

### 1. database migration

**current**: postgres via neon
**supabase**: managed postgres

#### steps

1. export your current schema:
```bash
pg_dump -h current-host -U user -d stamprly --schema-only > schema.sql
```

2. in supabase dashboard:
   - create new project
   - go to sql editor
   - paste and run your schema sql

3. export data:
```bash
pg_dump -h current-host -U user -d stamprly --data-only > data.sql
```

4. import data to supabase:
   - use sql editor to run data.sql
   - or use supabase cli: `supabase db push`

#### schema considerations

your current schema works perfectly with supabase since both use postgres. no changes needed to table structures.

row level security (rls) should be added:
```sql
ALTER TABLE creators ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE drops ENABLE ROW LEVEL SECURITY;

CREATE POLICY "creators can view own data"
  ON creators FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "creators can view own subscribers"
  ON subscribers FOR SELECT
  USING (creator_id IN (SELECT id FROM creators WHERE user_id = auth.uid()));
```

### 2. authentication migration

**current**: custom auth placeholder
**supabase**: built-in auth

#### replace auth code

instead of custom auth routes, use supabase auth:

```javascript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// sign up
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password'
});

// sign in
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password'
});

// google oauth
const { data, error } = await supabase.auth.signInWithOAuth({
  provider: 'google'
});
```

#### user_id references

update your creators table insertion to use supabase's auth.uid():
```sql
INSERT INTO creators (user_id, business_name, ...)
VALUES (auth.uid(), 'business name', ...);
```

### 3. file storage migration

**current**: uploadcare
**supabase**: supabase storage

#### create storage buckets

```sql
INSERT INTO storage.buckets (id, name, public)
VALUES ('logos', 'logos', true);

INSERT INTO storage.buckets (id, name, public)
VALUES ('uploads', 'uploads', true);
```

#### replace upload code

change from uploadcare to supabase storage:

```javascript
// upload file
const { data, error } = await supabase.storage
  .from('uploads')
  .upload(`${userId}/${fileName}`, file);

// get public url
const { data } = supabase.storage
  .from('uploads')
  .getPublicUrl(filePath);
```

### 4. api routes migration

**current**: node.js api routes in `/apps/web/src/app/api`
**supabase**: edge functions or keep current routes

#### option a: keep current api routes

your current api routes work fine and can continue using supabase as the database. just update the connection:

```javascript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function GET(request) {
  const { data, error } = await supabase
    .from('subscribers')
    .select('*');
  
  return Response.json({ subscribers: data });
}
```

#### option b: migrate to edge functions

move logic to supabase edge functions:

```typescript
// supabase/functions/get-subscribers/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  );

  const { data, error } = await supabase
    .from('subscribers')
    .select('*');

  return new Response(
    JSON.stringify({ subscribers: data }),
    { headers: { "Content-Type": "application/json" } }
  );
});
```

deploy:
```bash
supabase functions deploy get-subscribers
```

### 5. realtime features (optional upgrade)

supabase adds realtime capabilities you don't currently have:

```javascript
// subscribe to new subscribers
const subscription = supabase
  .channel('subscribers')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'subscribers'
  }, (payload) => {
    console.log('new subscriber:', payload.new);
  })
  .subscribe();
```

## environment variables

update your `.env`:

```env
# remove
DATABASE_URL=...

# add
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
```

## migration checklist

- [ ] create supabase project
- [ ] import database schema
- [ ] import data
- [ ] set up row level security policies
- [ ] configure authentication providers
- [ ] create storage buckets
- [ ] update database connection code
- [ ] test all api routes
- [ ] migrate file uploads to storage
- [ ] update environment variables
- [ ] deploy and test

## limitations and differences

### what works the same

- all sql queries
- postgres features
- table structure
- indexes and constraints

### what changes

- authentication is handled by supabase instead of custom code
- file uploads use supabase storage buckets
- connection pooling is managed automatically
- realtime subscriptions are available

### potential issues

1. **connection pooling**: supabase uses pgbouncer, which doesn't support all postgres features. prepared statements work differently.

2. **edge functions**: use deno instead of node.js. some npm packages won't work.

3. **pricing**: supabase has limits on free tier:
   - 500mb database
   - 1gb bandwidth
   - 50k monthly active users

## estimated migration time

- database migration: 1-2 hours
- authentication setup: 2-4 hours
- api route updates: 4-6 hours
- storage migration: 2-3 hours
- testing and fixes: 4-8 hours

total: 1-2 days for a complete migration
