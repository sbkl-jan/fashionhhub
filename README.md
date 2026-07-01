# FashionHub

FashionHub is a modern, responsive, full-stack e-commerce web application for clothing and branded dresses. Built from absolute scratch, this project serves as a step-by-step guided learning project.

## Tech Stack
- **Frontend:** React.js, Tailwind CSS, HTML, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **Authentication:** JWT (JSON Web Tokens)
- **Payment:** Razorpay / Stripe
- **Image Storage:** Cloudinary

## Directory Structure
```text
fashionhub_anti/
├── client/                 # Frontend React application
│   ├── public/             # Public static assets
│   └── src/                # React source code
│       ├── assets/         # Images, fonts, and global icons
│       ├── components/     # Reusable UI components
│       ├── pages/          # Page views
│       ├── services/       # API call handlers and utilities
│       ├── App.jsx         # Main App component
│       ├── index.css       # Global Tailwind CSS styles
│       └── main.jsx        # App entry point
├── server/                 # Backend Node.js Express application
│   ├── config/             # Configuration files (Database, Cloudinary, etc.)
│   ├── controllers/        # Request handling logic (Controller actions)
│   ├── middleware/         # Custom Express middlewares (Auth, Errors)
│   ├── models/             # MongoDB Mongoose schemas/models (User, Product, Order)
│   ├── routes/             # API route definitions
│   └── server.js           # Backend entry point
├── .gitignore              # Files to ignore in Git version control
└── package.json            # Root configuration for running client and server together
```

## Running the Application
Detailed instructions for running the frontend and backend will be added as we build them.
