# users-management

## Overview
This project is a simple **Users Management Page** built with **React + TypeScript** as a frontend practical task.
It allows viewing, searching, filtering users and displaying user details.

The project uses a public API and works completely on the client side without page refresh.

## Live demo => https://users-manegment.vercel.app/

---

## Features
- Fetch users from:
  https://jsonplaceholder.typicode.com/users
- Display users in a table with:
  - Name
  - Email
  - Company Name
  - City
- Real-time search by:
  - Name
  - Email
- Filter users by city
- View user details including:
  - Full user information
  - Address details
  - Company details
- Loading state while fetching data
- Error handling
- Empty state when no results are found

---

## Tech Stack
- React (Functional Components)
- TypeScript
- React Hooks
- Vite

---

## Setup Steps
1. Clone the repository:
```bash
git clone <repository-url>
```
2. Install dependencies:
```bash
npm install
```
3. Run the project:
```bash
npm run dev
```
4. Open in browser:  http://localhost:5173

---

## Technical Decisions Taken

- Used React functional components and hooks.

- Used TypeScript for better type safety.

- Kept the project simple and focused on core requirements.

- Implemented search and filtering on the client side.

---

## Assumptions Made

- The project is frontend only.

- No authentication or authorization is required.

- The API data structure is stable.