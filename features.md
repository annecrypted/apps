# stamprly features

this document lists and explains all features in stamprly, what they do, and how they work.

## core features

### 1. creator dashboard

**what it does**: provides an at-a-glance view of business health

**how it works**:
- aggregates data from multiple database tables
- calculates key metrics in real time
- displays activity feed from recent subscriber events
- shows quick action buttons for common tasks

**key metrics shown**:
- active subscriber count
- monthly recurring revenue (mrr)
- pending shipments needing packing
- churn rate over last 30 days
- new subscribers this month
- failed payment count
- address updates pending
- upcoming renewals in next 7 days

### 2. subscriber crm

**what it does**: manages the full lifecycle of subscribers

**how it works**:
- stores complete subscriber records in database
- tracks subscription status (active, paused, cancelled)
- maintains shipping address with validation
- logs all subscriber activity for audit trail
- calculates engagement scores
- supports tagging for segmentation

**subscriber data includes**:
- personal info (name, email, phone)
- full mailing address
- subscription tier
- payment status
- signup and renewal dates
- total spend to date
- engagement metrics
- custom notes and tags

**filtering and search**:
- search by name or email
- filter by subscription status
- filter by tier
- filter by tags
- quick filters for common segments

### 3. subscription tiers

**what it does**: lets creators offer multiple membership levels

**how it works**:
- each tier has pricing, benefits, and shipping frequency
- subscribers choose and can upgrade/downgrade
- tiers can be featured or hidden
- supports monthly and yearly billing
- can set member caps with waitlist

**tier configuration**:
- name and description
- monthly and/or yearly pricing
- billing frequency
- shipment frequency (monthly, quarterly, etc)
- included items list
- benefits description
- optional member limit
- waitlist toggle
- featured tier flag

**tier analytics**:
- current member count
- monthly recurring revenue per tier
- average retention
- lifetime revenue contribution

### 4. drops (mail campaigns)

**what it does**: organizes monthly shipment waves to subscribers

**how it works**:
- creator creates a drop for each shipment campaign
- assigns which tiers receive the drop
- system generates shipment records for eligible subscribers
- tracks packing progress and delivery status
- provides workflow from draft to completed

**drop lifecycle**:
1. draft - planning stage
2. scheduled - ready to pack
3. packing - actively being packed
4. labels ready - ready to print labels
5. shipped - packages sent
6. completed - all delivered

**drop data**:
- title and description
- month/season
- included items
- shipping notes for packing team
- estimated ship date
- target tiers
- manual recipient selection

**drop tracking**:
- total shipment count
- packing progress percentage
- delivered count
- issues and resends

### 5. shipment management

**what it does**: tracks individual packages from packing to delivery

**how it works**:
- one shipment record per subscriber per drop
- tracks packing status separately from shipping status
- stores tracking numbers and carrier info
- flags issues like lost packages or resend requests

**shipment states**:
- packing: unpacked → packing → packed
- shipping: created → in transit → delivered
- issues: delayed, returned, lost

**shipment actions**:
- mark as packed
- print shipping label
- add tracking number
- mark shipped
- flag for resend
- report issue

### 6. packing workflow

**what it does**: guides fulfillment team through packing process

**how it works**:
- shows list of unpacked orders
- checklist for each order
- scan or tap to mark items packed
- tracks progress percentage
- supports team assignment (future)

**packing features**:
- filter by drop
- filter by country/region
- batch progress tracking
- undo mistakes
- print packing slips
- missing item warnings

### 7. shipping labels

**what it does**: generates printable shipping labels in bulk

**how it works**:
- creates labels for all shipments in a drop
- formats for thermal printers or sheet labels
- groups by country for efficiency
- tracks which labels have been printed

**label options**:
- a4 sheet labels
- letter sheet labels
- thermal 4x6 labels
- group by domestic/international
- group by tier
- group by shipping class

**label data**:
- recipient name and address
- return address
- drop information
- barcode/qr code for scanning

### 8. address collection

**what it does**: securely collects and validates mailing addresses

**how it works**:
- public signup forms hosted by stamprly
- structured address fields
- country-aware validation
- confidence scoring
- change-of-address portal for subscribers

**address features**:
- apartment/unit support
- postal code validation
- format normalization
- duplicate detection
- household merge suggestions
- invalid address warnings

**privacy**:
- encrypted storage
- subscriber can request deletion
- discreet packaging options
- gdpr-ready structure

### 9. messaging center

**what it does**: enables email communication with subscribers

**how it works**:
- send to segments or all subscribers
- template library for common messages
- track opens and clicks
- schedule sends

**message types**:
- welcome emails
- renewal reminders
- payment failed notices
- shipping confirmations
- address confirmation requests
- anniversary rewards
- general announcements

**targeting**:
- all subscribers
- specific tier
- paused members
- failed payments
- drop recipients
- custom segments

### 10. analytics suite

**what it does**: provides business intelligence and reporting

**how it works**:
- tracks key metrics over time
- stores daily snapshots for historical analysis
- calculates cohort retention
- identifies trends and patterns

**metrics tracked**:
- subscriber growth
- churn rate
- mrr and arr
- average revenue per user
- lifetime value
- payment success rate
- retention by cohort
- geographic breakdown
- tier performance
- drop conversion rates

**visualizations**:
- line charts for trends
- bar charts for comparisons
- cohort retention tables
- geographic heat maps

### 11. creator storefront

**what it does**: public-facing page for new subscriber signups

**how it works**:
- branded page with creator's bio and branding
- displays available tiers
- showcases past drops in gallery
- embedded signup forms
- testimonials section
- faq section

**customization**:
- logo upload
- bio and description
- brand colors (future)
- custom domain (future)
- theme selection

### 12. retention features

**what it does**: reduces churn and increases subscriber lifetime value

**how it works**:
- offers pause instead of cancel
- suggests tier downgrade as alternative
- presents save discount on cancel flow
- collects churn survey feedback
- predicts at-risk members

**retention tools**:
- pause subscription (vacation mode)
- tier downgrade offers
- win-back campaigns
- anniversary rewards
- loyalty badges
- churn prediction
- inactive member alerts

### 13. waitlist mode

**what it does**: manages demand for capacity-limited tiers

**how it works**:
- when tier hits member cap, waitlist opens
- interested people join waitlist
- when spot opens, next person is notified
- tracks conversion from waitlist to member

**waitlist features**:
- public landing page
- email notifications
- priority invite codes
- conversion analytics

### 14. billing and payments

**what it does**: handles subscription billing and revenue

**how it works**:
- integrates with stripe (placeholder)
- processes recurring monthly/yearly charges
- handles failed payments with retry logic
- sends dunning emails
- generates invoices and receipts

**payment features**:
- monthly billing
- yearly billing with discount
- free trials
- coupons and discounts
- gift subscriptions
- proration on upgrades
- refund handling
- tax calculation (placeholder)

**financial dashboard**:
- mrr and arr
- churned revenue
- refunds
- lifetime value
- average revenue per user

### 15. settings and configuration

**what it does**: manages creator account settings

**how it works**:
- stores preferences in creator record
- updates apply across platform
- some settings affect subscriber experience

**settings categories**:
- business info (name, address)
- branding (logo, colors)
- shipping defaults
- discreet packaging toggle
- notification preferences
- team members (future)
- integrations (future)
- tax information (placeholder)

## special differentiator features

### discreet packaging

subscribers can request plain packaging with no branding for privacy. this setting can be:
- default for entire business
- overridden per subscriber
- tracked and respected in packing workflow

### anniversary rewards

system automatically flags members at key milestones:
- 3 months
- 6 months  
- 12 months
- each year after

creators can send special items or discounts to celebrate loyalty.

### surprise bonus picker

randomly selects subset of subscribers to receive extra items. helps with:
- using up extra inventory
- delighting random members
- creating word-of-mouth moments
- building community goodwill

### collector history

subscribers can view archive of all past drops they received:
- builds sense of collection
- increases perceived value
- encourages retention
- creates nostalgia

### vacation mode

subscribers can pause subscription for one month without canceling:
- reduces churn
- accommodates travel or budget
- keeps engagement alive
- easier than full cancellation

## how features work together

### new subscriber flow

1. visitor finds creator storefront
2. browses tiers and past drops
3. selects tier and enters info
4. payment processed via stripe
5. subscriber record created
6. welcome email sent
7. appears in creator dashboard
8. included in next drop shipment

### monthly drop flow

1. creator creates new drop
2. selects target tiers
3. shipments auto-generated for active subscribers
4. packing workflow begins
5. team marks orders as packed
6. labels printed in batches
7. packages shipped with tracking
8. delivery status updated
9. drop marked completed

### churn prevention flow

1. subscriber clicks cancel
2. system offers pause instead
3. if declined, offers tier downgrade
4. if declined, presents discount
5. if still canceling, shows survey
6. records reason for analytics
7. status changed to cancelled
8. win-back campaign queued
