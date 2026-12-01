# Architecture (Member One)

**Project:** QueueSmart Babcock (Campus Cafeteria Queue and Order Management System)

## 1. Architectural Layer and Step

### The layer
Our system is built in three layers:

| Layer | What it does in our system |
|---|---|
| Presentation | The pages students and cafeteria staff use to browse menus, join the queue and manage orders |
| Business logic | The rules: validating a pre-order, working out wait times, moving an order through its stages |
| Data | Where users, menus, orders and queue records are stored |

My part is the **backend**, which sits mainly in the **business logic layer**. It receives requests from the pages, applies the rules, and talks to the database. The PRD says the first version will focus on the backend and the essential queuing and order handling, so this is the core of what we are building first.

### The step
We are at the **architecture design** step. The PRD has already told us what the system must do, so now we decide how it will be built. This comes after requirements and before coding. Deciding the structure first means the pieces we build later will fit together and we won't have to redo work.

## 2. Components of the Backend

1. **API**
   - The entry point of the backend.
   - The pages send requests to it (for example, "place this pre-order" or "join the queue") and it sends back a response.

2. **Authentication**
   - Checks who is logging in and what they are allowed to do.
   - Students can order and join the queue. Only authorized cafeteria staff can manage menus and update orders.

3. **Menu management**
   - Lets cafeteria staff add meals, change prices and mark an item as unavailable.

4. **Order handling**
   - Creates a pre-order and tracks its status: placed, being prepared, ready for pickup.

5. **Queue management**
   - Handles the virtual queue, so students don't have to stand in the line.
   - Works out the live wait time shown to students during peak hours.

6. **Notifications**
   - Tells a student when their order is ready, so they know when to come for pickup.

7. **Data access**
   - The only part that talks to the database directly.
   - Everything else asks it for data, so if we change the database later, we only fix one place.

## 3. Why We Chose This Technology

### Our choice
**Java with Spring Boot**, exposed to the frontend as a **REST API**.

### Reasons
- **We are learning Java in class.** We can build it and debug it ourselves instead of copying code we don't understand.
- **Spring Boot does a lot of the setup.** It handles the web server and request routing, so we can spend our time on the queue and order logic.
- **It is used in real companies.** What we learn here is useful beyond this assignment.
- **REST keeps the frontend flexible.** The PRD describes a web-based platform, and the same backend could serve a mobile app later.

### Other options we looked at

| Option | Good side | Why we didn't pick it |
|---|---|---|
| Node.js with Express | Quick to start | We know Java better |
| Python with Django | Fast to build with | Learning a new language mid-project would slow us down |

### The downside
Spring Boot is heavier and harder to learn at the start than the other two. We think it is worth it for the structure it gives us.
