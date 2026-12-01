Architecture (Member One)
Project: Campus Food Ordering App

1. Architectural Layer and Step
The layer
Our app is built in three layers:

Layer	What it does in our app
Presentation	The pages students and vendors see and click on
Business logic	The rules of the system, such as checking an order is valid and working out the total
Data	Where users, menus and orders are stored
My part is the backend, which sits mainly in the business logic layer. It is the middle layer: it receives requests from the pages, applies the rules, and talks to the database.

The step
We are at the architecture design step. The PRD already tells us what the app must do, so now we decide how it will be built. This comes after requirements and before coding. Deciding the structure first means the pieces we build later will fit together and we won't have to redo work.

2. Components of the Backend
1.
API

The entry point of the backend.
The pages send requests to it (for example, "place this order") and it sends back a response.
2.
Authentication

Checks who is logging in and what they are allowed to do.
A student can order food, but only a vendor can change a menu.
3.
Order handling

The main part of the app.
Creates the order, adds up the total, and tracks its status: placed, being prepared, ready for pickup.
4.
Menu and vendor management

Lets vendors add food items and change prices.
Lets them mark an item as sold out so students can't order it.
5.
Payment connection

Links to an existing payment service.
We don't handle card details ourselves, which is safer.
6.
Notifications

Tells a student when their order is ready, so they don't keep checking or wait in a queue.
7.
Data access

The only part that talks to the database directly.
Everything else asks it for data, so if we change the database later, we only fix one place.
3. Why We Chose This Technology
Our choice
Java with Spring Boot, exposed to the frontend as a REST API.

Reasons
We are learning Java in class. We can build it and debug it ourselves instead of copying code we don't understand.
Spring Boot does a lot of the setup. It handles the web server and request routing, so we can spend our time on the ordering logic.
It is used in real companies. What we learn here is useful beyond this assignment.
REST keeps the frontend flexible. It works with a website now, and a mobile app could use the same backend later.
Other options we looked at
Option	Good side	Why we didn't pick it
Node.js with Express	Quick to start	We know Java better
Python with Django	Fast to build with	Learning a new language mid-project would slow us down
The downside
Spring Boot is heavier and harder to learn at the start than the other two. We think it is worth it for the structure it gives us.
