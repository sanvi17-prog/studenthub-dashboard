# StudentHub — Student Management Dashboard

A responsive multi-page student management dashboard built using React. This project demonstrates client-side routing, shared state management using Context API, and reusable components.

## Features

- Dashboard with dynamic student statistics.
- Student management: add, search and delete students.
- Shared student data using React Context API.
- Navigation using React Router DOM.
- Loading skeleton while the dashboard loads.
- Custom 404 Not Found page.
- Responsive layout for mobile and desktop.

## Tech Stack

- React
- JavaScript
- React Router DOM
- Context API
- CSS
- Vite

## Project Structure

```text
src/
├── components/
│   ├── Sidebar.jsx
│   ├── Layout.jsx
│   └── LoadingSkeleton.jsx
├── context/
│   └── StudentContext.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Students.jsx
│   ├── Settings.jsx
│   └── NotFound.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

Clone the repository:

```bash
git clone https://github.com/sanvi17-prog/studenthub-dashboard.git
```

Navigate into the project:

```bash
cd studenthub
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Application Routes

| Route | Page |
|---|---|
| `/` | Dashboard |
| `/students` | Student Management |
| `/settings` | Settings |
| `*` | 404 Not Found |

#dashboard preview
/Screenshot 2026-12-31 011819.png


## State Management

StudentHub uses React Context API to share student records across multiple routes. Adding or deleting students updates the Dashboard statistics automatically.

## Future Improvements

- Persistent storage using a backend API.
- Student profile editing.
- Authentication and authorization.
- Database integration.

## Author

Sanvi Bhaskar Mhatre
