⚽ Football Field Reservation System
📌 Project Description

This project is a Football (Soccer) Field Reservation Web Application built using React.js.

The purpose of this project is to demonstrate my understanding of React fundamentals such as:

Props

State management

React Router

useNavigate & useLocation

CRUD operations

Component communication

Clean UI and responsive design

This project was developed as my final React course project.

🔐 Authentication

Users must Sign Up to create an account.

Users must Sign In to access reservation features.

Protected routes are implemented to prevent unauthorized access.

User data and session are stored using localStorage.

📅 Reservation System (CRUD)

Users can:

Create a new reservation

View all reservations

Edit existing reservations

Delete reservations

Cancel or restore reservation status

All data is stored in localStorage since no backend or database is used.

🔄 Required Navigation Flow

The project includes the mandatory:

Form → useNavigate → Display Page

The reservation form is located at /reserve

After submitting the form, useNavigate redirects to a confirmation page

The confirmation page uses useLocation to display the submitted data

🧠 React Concepts Used
Hooks:

useState

useEffect

useMemo

useContext

useNavigate

useLocation

useParams

Custom Hook:

useLocalStorage

Props:

Props are used to pass data and functions between components (for example: add, update, delete reservations).

🎨 UI / UX Features

Sidebar with collapse/expand

Dark / Light theme switch

Page animations

Modal animations

Responsive design

Social media SVG icons in the footer