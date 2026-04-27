# stamprly tech stack

this document explains the technologies used in stamprly and the reasoning behind each choice.

## frontend

### react

**what it is**: javascript library for building user interfaces

**why we chose it**:
- component-based architecture makes ui reusable and maintainable
- huge ecosystem of libraries and tools
- strong community support and documentation
- hooks provide clean way to manage state and side effects
- virtual dom enables efficient updates

**alternatives considered**:
- vue: simpler learning curve but smaller ecosystem
- svelte: better performance but less mature ecosystem
- angular: more opinionated but heavier framework

### tailwind css

**what it is**: utility-first css framework

**why we chose it**:
- rapid ui development with utility classes
- consistent design system built in
- no context switching between html and css files
- easy to customize and extend
- smaller bundle size than component libraries
- responsive design is straightforward

**alternatives considered**:
- styled-components: more javascript but harder to scan visually
- css modules: more boilerplate and file management
- traditional css: harder to maintain consistency

### vite

**what it is**: build tool and development server

**why we chose it**:
- extremely fast hot module replacement
- optimized production builds
- simple configuration
- native es modules support
- better developer experience than webpack

**alternatives considered**:
- webpack: more mature but slower and more complex
- parcel: simpler but less control
- rollup: better for libraries than applications

## backend

### node.js

**what it is**: javascript runtime for server-side code

**why we chose it**:
- same language as frontend (javascript)
- large package ecosystem via npm
- good performance for i/o-bound operations
- easy to deploy to serverless platforms
- familiar to most web developers

**alternatives considered**:
- python: great for data science but slower for web apis
- go: better performance but different language
- ruby: elegant syntax but smaller ecosystem

### serverless functions

**what it is**: stateless functions deployed to cloud platforms

**why we chose it**:
- zero server management required
- automatic scaling based on demand
- pay only for actual usage
- simple deployment process
- reduced operational complexity

**alternatives considered**:
- traditional server: more control but requires ops work
- containers: good middle ground but more complex
- platform-as-a-service: easier but less flexibility

## database

### postgresql

**what it is**: relational database management system

**why we chose it**:
- mature and battle-tested
- excellent support for complex queries
- acid compliance for data integrity
- jsonb support for flexible data when needed
- full text search capabilities
- advanced indexing options
- strong consistency guarantees

**why relational over nosql**:
- data is inherently relational (subscribers belong to creators, shipments belong to drops)
- need for complex joins and aggregations
- transactions for multi-step operations
- schema validation prevents bad data

**alternatives considered**:
- mysql: good but postgres has better features
- mongodb: flexible schema but poor for relational data
- sqlite: great for local dev but not for production scale

### neon database

**what it is**: serverless postgres platform

**why we chose it**:
- managed postgres with zero ops
- automatic scaling and backups
- generous free tier
- branching for development workflows
- fast cold starts
- pay only for storage and compute used

**alternatives considered**:
- supabase: excellent but more opinionated
- planetscale: great for mysql but we need postgres
- aws rds: reliable but requires more configuration

## data access

### sql template tag

**what it is**: lightweight sql query builder using template literals

**why we chose it**:
- write actual sql instead of abstraction layer
- automatic sql injection protection
- full power of sql for complex queries
- zero learning curve if you know sql
- transaction support
- minimal overhead

**why not an orm**:
- orms hide what's happening in database
- harder to optimize complex queries
- abstractions leak when you need performance
- sql is more explicit and debuggable
- less magic means fewer surprises

**alternatives considered**:
- prisma: type-safe but adds complexity
- drizzle: modern but another abstraction
- knex: query builder but still hides sql
- sequelize: heavyweight and legacy

## development tools

### git

**what it is**: version control system

**why we use it**:
- industry standard for code versioning
- enables collaboration
- tracks history of changes
- branching for feature development

### npm

**what it is**: package manager for javascript

**why we use it**:
- default for node.js ecosystem
- huge registry of packages
- simple dependency management
- script running capabilities

**alternatives considered**:
- yarn: faster but npm has caught up
- pnpm: disk efficient but less common

## design approach

### utility-first css

instead of component libraries, we use:
- tailwind for rapid styling
- custom components built from scratch
- strict design system in documentation
- ghost borders and pill taxonomy patterns

**why not component libraries**:
- generic look and feel
- harder to customize deeply
- larger bundle sizes
- vendor lock-in
- learning curve for library-specific apis

## deployment

### vercel

**what it is**: deployment platform for frontend apps

**why we chose it**:
- zero-config deployments
- automatic https and cdn
- preview deployments for branches
- excellent developer experience
- optimized for react and vite

**alternatives considered**:
- netlify: similar but vercel is faster
- cloudflare pages: good but less polished
- aws amplify: powerful but complex

## future considerations

### what we might add

**caching layer**:
- redis for dashboard metrics
- reduces database load
- faster response times

**background jobs**:
- queue for bulk operations
- email sending
- report generation

**search**:
- elasticsearch for advanced search
- better than sql full text search
- faceted filtering

**file storage**:
- s3 or cloudflare r2
- logo uploads
- drop images
- packing slips

### what we intentionally avoid

**microservices**:
- adds complexity
- harder to debug
- network overhead
- overkill for this scale

**graphql**:
- rest is simpler
- less tooling required
- easier to cache
- no need for flexible queries yet

**heavy state management**:
- redux or mobx
- adds boilerplate
- react hooks are sufficient
- simpler mental model

## technical debt awareness

### current shortcuts

- demo data seeded for all creators (will need multi-tenant auth)
- no pagination on lists (will add when needed)
- basic error handling (will improve with monitoring)
- placeholder for stripe integration (will implement when needed)

### when to address

- auth when launching to real users
- pagination when lists exceed 100 items
- monitoring when in production
- stripe when taking payments

## performance philosophy

### current approach

- optimize for developer experience
- profile before optimizing
- use database indexes for common queries
- keep bundle size reasonable

### when to optimize

- when metrics show actual problems
- when users complain about speed
- when costs get high
- not before it's needed

## security approach

### current measures

- sql injection protection via parameterized queries
- input validation on all api routes
- https in production
- environment variables for secrets

### planned additions

- authentication and authorization
- rate limiting on api routes
- csrf protection
- security headers
