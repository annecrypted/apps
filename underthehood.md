# under the hood: stamprly architecture

this document explains how stamprly is structured internally and why key architectural decisions were made.

## core architecture

stamprly is built as a fullstack javascript application with three main layers:

### 1. presentation layer (frontend)
- react components for ui
- pages in `/apps/web/src/app/`
- client-side state management
- responsive design system

### 2. api layer (backend)
- node.js serverless functions
- routes in `/apps/web/src/app/api/`
- business logic and validation
- database queries

### 3. data layer (database)
- postgres relational database
- normalized schema design
- indexed for performance
- referential integrity

## data flow

### typical request flow

1. user interacts with ui (clicks button, submits form)
2. frontend component calls api route via fetch
3. api route validates input
4. api route queries database using sql template tag
5. database returns data
6. api route formats and returns json response
7. frontend updates ui with new data

### example: creating a subscriber

```
user fills form → frontend validates → POST /api/subscribers →
backend validates → INSERT INTO subscribers → database saves →
returns new subscriber → frontend adds to list → ui updates
```

## key abstractions

### sql template tag

instead of using an orm, stamprly uses a lightweight sql template tag. this provides:
- sql injection protection via parameterized queries
- direct sql control for complex queries
- minimal abstraction overhead
- transaction support

why not an orm:
- sql is more explicit and readable
- easier to optimize complex queries
- no learning curve for new abstractions
- better performance for analytical queries

### component organization

pages are organized by feature domain, not by technical layer:

```
/dashboard/
  page.jsx              # dashboard home
  /subscribers/
    page.jsx            # subscriber list
    /[id]/
      page.jsx          # subscriber detail
  /tiers/
    page.jsx            # tier list
  /drops/
    page.jsx            # drops list
```

this keeps related code together and makes features easy to find.

### api route design

each api route handles one resource:
- `/api/subscribers` - subscriber crud
- `/api/tiers` - tier management  
- `/api/drops` - drop campaigns
- `/api/dashboard/metrics` - aggregated metrics

routes follow rest conventions:
- GET for reading
- POST for creating
- PATCH for updating
- DELETE for removing

## database design decisions

### normalized structure

the schema uses traditional normalization:
- subscribers reference tiers (many-to-one)
- drops reference creators (many-to-one)
- shipments reference drops and subscribers (many-to-one each)

this prevents data duplication and maintains consistency.

### creator-scoped data

everything belongs to a creator:
- subscribers have creator_id
- drops have creator_id
- tiers have creator_id

this makes it simple to:
- filter data by creator
- implement row-level security later
- support multi-tenant architecture

### activity logging

subscriber actions are logged to `subscriber_activity`:
- audit trail of changes
- analytics and reporting
- debugging customer issues
- timeline views

### soft deletes

subscribers aren't hard deleted. instead:
- status changes to 'cancelled'
- cancellation_date is set
- data remains for analytics

this preserves:
- historical data
- revenue calculations
- customer win-back campaigns

## frontend patterns

### data fetching

components fetch their own data using hooks:

```javascript
useEffect(() => {
  async function fetchData() {
    const response = await fetch('/api/subscribers');
    const data = await response.json();
    setSubscribers(data.subscribers);
  }
  fetchData();
}, []);
```

benefits:
- components are self-contained
- data loading is explicit
- easy to understand data dependencies

### error handling

errors are handled at the component level:

```javascript
try {
  const response = await fetch('/api/subscribers');
  if (!response.ok) throw new Error('failed to fetch');
  // success path
} catch (error) {
  console.error(error);
  setError('could not load subscribers');
}
```

errors are shown in the ui, not just console.

### design system

the ui follows a strict design system:
- ghost borders (#E5E7EB) for structure
- pill badges for metadata
- inter font throughout
- no drop shadows on resting state
- specific color palette

this creates visual consistency without a heavy component library.

## performance considerations

### database indexes

key indexes for performance:
- creator_id on all tables (most queries filter by creator)
- subscriber email (for lookups)
- drop and subscriber ids on shipments (joins)
- composite index on analytics snapshots (creator + date)

### query optimization

analytical queries (dashboard metrics) are optimized:
- single query per metric when possible
- indexes support common filters
- avoid n+1 queries with joins

### pagination

lists will support pagination once data grows:
- limit queries to 100 results
- use cursor-based pagination for consistency
- offset pagination for simpler cases

## security patterns

### input validation

all api routes validate input:
- required fields checked
- data types verified
- business rules enforced

### sql injection protection

the sql template tag automatically parameterizes queries:
```javascript
// safe - parameters are escaped
await sql`SELECT * FROM users WHERE id = ${userId}`;
```

### authentication readiness

the schema includes:
- user_id references
- creator ownership of all data
- activity logging for audit

authentication will gate access to:
- only the creator's data
- api routes require valid session
- row-level policies in database

## scalability approach

### current scale

designed for:
- hundreds of creators
- thousands of subscribers per creator
- millions of records total

### future scaling

when needed:
- read replicas for reporting queries
- caching layer for dashboard metrics
- background jobs for bulk operations
- cdn for static assets

## why these choices

### postgres over nosql

chosen because:
- relational data (subscribers belong to creators, shipments belong to drops)
- need for complex queries and joins
- transactions for data consistency
- mature tooling and ecosystem

### serverless functions over monolith

chosen because:
- easy to deploy
- scales automatically
- pay per use
- simple mental model

### direct sql over orm

chosen because:
- full control over queries
- easier to optimize
- less abstraction to learn
- better for complex analytics

### component colocation over separation

chosen because:
- easier to find related code
- features are self-contained
- refactoring is simpler
- new developers onboard faster
