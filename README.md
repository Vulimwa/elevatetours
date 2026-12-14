# Elevate Tours and Travel

**Discover East Africa. Experience Extraordinary Journeys.**

Elevate Tours and Travel is a modern tourism and travel booking web application designed to showcase beautiful destinations across Kenya and East Africa. The platform allows customers to explore destinations, discover available tours and submit travel booking requests through an intuitive and user-friendly interface.

The system combines a React frontend with a Django backend to provide an interactive customer experience and an administrative dashboard for monitoring and managing booking activities.

### Homepage
<img width="1567" height="751" alt="Screenshot 2026-12-13 174231" src="https://github.com/user-attachments/assets/e181708b-76a6-4173-9d54-34d57843f042" />


### Destinations Page
<img width="1560" height="762" alt="Screenshot 2026-12-13 174302" src="https://github.com/user-attachments/assets/96751c68-e874-4c38-bb76-a9210818389b" />


### Tour Listings
<img width="1565" height="749" alt="Screenshot 2026-12-13 174359" src="https://github.com/user-attachments/assets/8cf4f61c-149d-4879-a16b-84c00c319c3e" />


### Booking Form
<img width="1565" height="755" alt="Screenshot 2026-12-13 174703" src="https://github.com/user-attachments/assets/3c3c7b54-5b54-4f3b-8bcf-af33d72248f6" />


### Administrative Dashboard
<img width="1567" height="755" alt="Screenshot 2026-12-13 174504" src="https://github.com/user-attachments/assets/68814b0d-cf18-486a-91d5-46b46c20003b" />
---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Project Objectives](#project-objectives)
3. [Key Features](#key-features)
4. [System Architecture](#system-architecture)
5. [Technologies Used](#technologies-used)
6. [Project Structure](#project-structure)
7. [Database Design](#database-design)
8. [Installation and Setup](#installation-and-setup)
9. [API Endpoints](#api-endpoints)
10. [Administrative Dashboard](#administrative-dashboard)
11. [Screenshots](#screenshots)
12. [Future Improvements](#future-improvements)
13. [Author](#author)

---

## Project Overview

Elevate Tours and Travel aims to simplify the process of discovering travel destinations and making tour bookings.

The platform focuses on promoting Kenya's tourism industry and showcasing attractive travel experiences across East Africa.

Customers can browse destinations, explore tour information and submit booking requests without needing to create an account.

The administrative dashboard provides an overview of booking activities, destination statistics and booking statuses, helping the business monitor its operations.

---

## Project Objectives

- Develop a responsive and user-friendly tourism website.
- Showcase attractive destinations across Kenya and East Africa.
- Allow customers to explore available tours and travel packages.
- Provide an online booking submission system.
- Store and manage customer booking information.
- Develop an administrative dashboard for monitoring bookings.
- Present booking statistics through interactive charts.
- Improve accessibility to travel information and booking services.

---

## Key Features

### 1. Homepage
- Modern and visually appealing landing page.
- Tourism-focused hero section.
- Featured travel destinations.
- Clear navigation and calls to action.
- Responsive user interface.

### 2. Destinations
- Display of available travel destinations.
- Destination descriptions and images.
- Country and travel information.
- Pricing and trip duration information.

### 3. Tour Listings
- Display of available tour packages.
- Tour descriptions and pricing.
- Featured tour listings.
- Destination-based filtering.

### 4. Booking System
- Customer booking form.
- Collection of customer details.
- Destination selection.
- Travel date and number of travellers.
- Booking information stored in the database.
- Booking status tracking.

### 5. Administrative Dashboard
- Overview of total bookings.
- Booking statistics.
- Destination-based booking analysis.
- Booking status statistics.
- Visual charts using Chart.js.
- Access to customer booking records.

---

## System Architecture

The application follows a client-server architecture.

**Frontend – React**

Handles the customer-facing interface, navigation, destination displays and booking form.

**Backend – Django**

Processes requests, manages application logic, retrieves information and handles booking submissions.

**Database – SQLite**

Stores destination, tour and customer booking information during development.

**Data Visualization – Chart.js**

Provides graphical representations of booking statistics.

### Application Workflow

1. Customers access the React frontend.
2. Customers browse destinations and available tours.
3. Customers submit booking information.
4. React sends the booking data to the Django backend.
5. Django validates and processes the information.
6. Booking records are saved in the database.
7. The administrative dashboard retrieves booking information and displays statistics.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Frontend functionality |
| HTML5 | Webpage structure |
| CSS3 | Styling and layout |
| Bootstrap | Responsive design |
| Python | Backend programming |
| Django | Backend framework |
| Django REST Framework | API development |
| SQLite | Database management |
| Chart.js | Data visualization |
| Git | Version control |
| GitHub | Source code hosting |
| Vite | Frontend development environment |

---

## Project Structure

```text
.
├── backend/
│   ├── requirements.txt
│   └── Travel/
│       ├── Travel/                 # Django settings and URL configuration
│       ├── myapp/                  # Models, API views, serializers, templates
│       └── manage.py
├── frontend/
│   ├── public/                     # Static images and icons
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## Database Design

The application uses Django models to manage its database records.

### Tour Model
Stores information about available tour packages.

- Name
- Destination
- Description
- Price
- Currency
- Image
- Featured status

### Destination Model
Stores information about travel destinations.

- Name
- Country
- Description
- Image URL
- Price
- Duration

### Booking Model
Stores customer booking information.

- Customer name
- Email address
- Phone number
- Destination
- Travel date
- Number of travellers
- Additional message
- Booking status
- Booking creation date

### Payment Model
Stores M-Pesa payment requests and their statuses for a booking.

- Booking
- Phone number and amount
- Payment status and transaction reference

---

## Installation and Setup

Follow these instructions to run the project locally.

### Prerequisites

Ensure you have installed:

- Python
- Node.js and npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd "Elevate Tours and Travel"
```

### 2. Set Up the Backend

From the repository root, create and activate a virtual environment:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
```

Install the backend dependencies:

```powershell
pip install -r requirements.txt
```

Move to the Django project, apply migrations, and start the development server:

```powershell
cd Travel
python manage.py migrate
python manage.py runserver
```

Backend URL:

http://127.0.0.1:8000/

### 3. Set Up the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173/

### M-Pesa sandbox configuration (optional)

To enable the M-Pesa payment endpoints, create a `.env` file in
`backend/Travel/` and provide `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`,
`MPESA_SHORTCODE`, `MPESA_PASSKEY`, and an HTTPS `MPESA_CALLBACK_URL`.
Use sandbox credentials while testing; do not commit this file.

---

## API Endpoints

The Django backend provides API endpoints for communication with the React frontend.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tours/` | Retrieve featured tours |
| GET | `/api/destinations/` | Retrieve destinations |
| POST | `/api/bookings/` | Submit a customer booking |
| GET | `/api/dashboard/` | Access the administrative dashboard |
| POST | `/api/payments/initiate/` | Start an M-Pesa payment request |
| POST | `/api/mpesa/callback/` | Receive an M-Pesa payment result |

**Note:** The dashboard is a Django-rendered page, while the other endpoints provide application data and booking functionality.

---

## Administrative Dashboard

The administrative dashboard provides a centralised view of the tourism business's booking activities.

Its functionality includes:

- Monitoring total bookings.
- Viewing destination statistics.
- Tracking pending, confirmed and cancelled bookings.
- Analysing booking information using charts.
- Viewing individual customer booking records.

The dashboard uses Django ORM queries to retrieve and analyse booking information from the database, while Chart.js presents selected statistics visually.

---


## Future Improvements

Potential future enhancements include:

- Integration of online payment services.
- Email booking confirmations.
- Advanced tour search and filtering.
- Improved booking management capabilities.
- Integration of Google Maps.
- Deployment to a production hosting environment.
- Improved analytics and business reporting.
- Cloud-based database and image storage.

---

## Author

**Faith Njogu**

Project: Elevate Tours and Travel

Developed as a full-stack web development project using React.js and Django.

---

## License

This project is currently developed as an independent software project. Licensing terms can be added when the project is prepared for public distribution.

---

**Elevate Tours and Travel – Explore More. Experience More.**
