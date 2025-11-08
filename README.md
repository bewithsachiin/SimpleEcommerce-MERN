git commit -m "first commit"# Sachin Pandey Store - E-Commerce Web Application

A full-stack e-commerce application built with React and Node.js, featuring a sleek glassmorphism design. This project showcases modern web development practices with a beautiful, responsive user interface.

**Author: Sachin Pandey**

## ✨ Features

- **Product Catalog**: Clean product browsing with detailed cards
- **Shopping Cart**: Add/remove items with real-time updates
- **Responsive Design**: Works perfectly on desktop and mobile
- **Modern UI**: Glassmorphism design with smooth animations
- **Cart Popup**: Quick access cart from the products page
- **Multi-page Navigation**: Seamless navigation between sections

## 🛠️ Tech Stack

### Frontend
- React (with Hooks)
- Vite (build tool)
- Axios (API calls)
- Lucide React (icons)
- CSS3 with glassmorphism effects

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- RESTful API design
- CORS enabled

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB

### Installation

1. **Clone & Setup Backend**
   ```bash
   cd backend
   npm install
   npm run seed  # Add sample products
   npm start     # Runs on port 5000
   ```

2. **Setup Frontend** (in new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev   # Runs on port 5173
   ```

3. **View Application**
   - Open http://localhost:5173 in your browser

## 📁 Project Structure

```
sk-store/
├── frontend/          # React application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── App.jsx        # Main app component
│   │   └── api.js         # API configuration
│   └── package.json
├── backend/           # Express server
│   ├── src/
│   │   ├── models/        # Database models
│   │   ├── controllers/   # Business logic
│   │   └── routes/        # API routes
│   ├── server.js          # Server entry point
│   └── package.json
└── README.md
```

## 🎨 Design & Styling

This project features a modern glassmorphism design that I created with AI assistance. The theme uses:

- Dark gradient backgrounds
- Backdrop blur effects
- Subtle transparency
- Smooth hover animations
- Consistent color palette (#0a0a0a to #2a2a2a backgrounds, #ff4757 accents)

  *Styling created with AI assistance.*
  
## 🔧 API Endpoints

- `GET /api/products` - Fetch all products
- `GET /api/cart` - Get cart contents
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/remove` - Remove item from cart

## 💡 Key Learnings

- Building responsive React applications
- Implementing modern CSS techniques (glassmorphism)
- Creating RESTful APIs with Express
- Working with MongoDB and Mongoose
- State management in React
- Component composition and reusability

---

Built with modern web technologies and a focus on clean, maintainable code. 

