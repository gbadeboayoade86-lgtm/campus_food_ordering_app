# Architecture (Member Two)

**Project:** Campus Food Ordering App

## 1. Shape-of-System Decision

### Our decision
We will build the system as a **monolith**. That means one application, with one codebase, that is deployed as a single unit.

### Reasons
- **Our team is two people.** Running several separate services would cost more time than we have.
- **It is simpler to build and test.** There is one place to run the code and one place to look when something breaks.
- **Our traffic is small.** The system serves one campus cafeteria. The busiest time is meal hours, but that is not enough to need separate services that scale on their own.
- **We can split it later.** We will keep the code organised into clear parts (menus, orders, queue, users), so if the system grows, those parts can become separate services.

### What we gave up
| | Monolith (our choice) | Microservices |
|---|---|---|
| Setup | Simple | Complicated |
| Deployment | One unit | Many units |
| Scaling | The whole app scales together | Each part scales on its own |
| Fits a team of two | Yes | No |

## 2. Database Decision and Hosting Plan

### The database
We will use a **relational database (SQL)**, specifically **PostgreSQL**.

### Reasons
- **Our data is connected.** A student places an order, an order contains meals, and meals belong to the cafeteria menu. SQL handles these links well.
- **Orders must be saved correctly.** An order should either be saved fully or not at all. SQL transactions guarantee that, so we never end up with half an order or a student stuck in the queue twice.
- **It is free and works with Spring Boot.** We can connect it to our Java backend easily.

### Why not NoSQL
NoSQL databases like MongoDB suit data that changes shape a lot. Ours is structured and linked, so SQL is the better fit.

### Hosting plan
- **While developing:** PostgreSQL running on our own laptops.
- **For the live system:** a managed cloud database (for example Supabase, Neon or AWS RDS) on a free or low-cost plan. The provider takes care of updates, security patches and automatic backups, so we don't have to run our own server.
- **Backups:** daily automatic backups through the provider.

## 3. Buy vs Build

### What we will buy
| Part | What we will use | Why |
|---|---|---|
| Login security | Spring Security | Security is easy to get wrong, so we use something proven |
| Hosting | A cloud provider | Cheaper and safer than running our own server |
| Database hosting | A managed PostgreSQL service | The provider handles backups and maintenance |
| Notifications (email or SMS) | An existing service | Sending messages reliably is not our core job |
| Payments (if we add online payment) | An existing payment provider | We should never store card details ourselves |

### What we will build
| Part | Why |
|---|---|
| Virtual queue and wait-time logic | This is the main idea of our product |
| Order handling and statuses | Specific to how our cafeteria works |
| Menu management for staff | Designed around what the staff actually need |
| User interface | It is our own design, and building it is part of the learning |

### The rule we followed
We buy anything standard and risky, like login, hosting and payments. We build what makes our product different.
