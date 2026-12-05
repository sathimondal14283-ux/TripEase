

\# TripEase - Travel Planning \& Booking Platform



\## Project Overview

TripEase is a web-based travel planning and booking platform. It allows users to explore destinations, view travel details and submit booking requests. Administrators can manage destinations and approve or reject customer bookings.



\## Technologies Used



\### Frontend

\- React.js

\- React Router

\- HTML

\- CSS

\- JavaScript



\### Backend

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- JWT Authentication

\- bcryptjs



\## Main Features



\### User Features

\- User Registration and Login

\- Secure Password Hashing

\- JWT-based Authentication

\- Browse Travel Destinations

\- Search Destinations

\- View Destination Details

\- Select Travel Date

\- Select Number of Travellers

\- Calculate Total Price

\- Submit Booking Requests

\- View My Bookings

\- Track Booking Status



\### Admin Features

\- Admin Authentication

\- Role-based Authorization

\- View All Bookings

\- Approve or Reject Bookings

\- Add New Destinations

\- Edit Destinations

\- Delete Destinations

\- View Booking Statistics



\## Project Structure



```text

TripEase/

│

├── client/

│   ├── src/

│   │   ├── pages/

│   │   ├── App.jsx

│   │   ├── App.css

│   │   └── main.jsx

│   └── package.json

│

├── server/

│   ├── config/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── .env

│   ├── index.js

│   └── package.json

│

└── README.md

```



\## Installation and Setup



\### Requirements

\- Node.js

\- MongoDB

\- Visual Studio Code



\### 1. Clone the Repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd TripEase

```



\### 2. Install Backend Dependencies



```bash

cd server

npm install

```



\### 3. Configure Environment Variables



Create a `.env` file inside the server folder.



```env

PORT=5000

MONGO\_URI=mongodb://localhost:27017/tripease

JWT\_SECRET=your\_secret\_key

```



\### 4. Start Backend Server



```bash

node index.js

```



Backend runs at:



http://localhost:5000



\### 5. Install Frontend Dependencies



Open another terminal:



```bash

cd D:\\TripEase\\client

npm install

```



\### 6. Start Frontend



```bash

npm run dev

```



Frontend runs at:



http://localhost:5173



\## API Endpoints



\### Authentication

\- POST /api/auth/register

\- POST /api/auth/login



\### Users

\- GET /api/users/profile



\### Destinations

\- GET /api/destinations

\- GET /api/destinations/:id

\- POST /api/destinations

\- PUT /api/destinations/:id

\- DELETE /api/destinations/:id



\### Bookings

\- POST /api/bookings

\- GET /api/bookings/my-bookings

\- GET /api/bookings/all

\- PUT /api/bookings/:id/status



\## Database



Database Name: tripease



Collections:

\- users

\- destinations

\- bookings



\## Booking Workflow



1\. User registers or logs in.

2\. User selects a destination.

3\. User enters travel date and number of people.

4\. System calculates the total price.

5\. User submits a booking request.

6\. Admin reviews the booking.

7\. Admin approves or rejects the request.

8\. User can view the updated booking status.



\## Security Features



\- Password hashing using bcryptjs

\- JWT-based authentication

\- Protected API routes

\- Role-based authorization

\- Environment variables for sensitive configuration



\## Project Status



The project is developed as an academic capstone project.



\## Author



BCA Cyber Security Student



\## License



This project is developed for educational purposes.

```





