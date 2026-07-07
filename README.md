<<<<<<< HEAD
# AI Life Assistant Dashboard 🪞

A comprehensive full-stack application that serves as your personal digital assistant and smart dashboard. Features AI-powered chat, email management, task tracking, and budget management all in one beautiful dark-themed interface.

## 🎯 Features

### 1. **Smart Mirror Dashboard**
- Real-time clock with seconds display
- Current date and time in natural language
- Daily tasks summary
- Budget overview with spending visualization
- Motivational quotes
- Quick access buttons for all features

### 2. **AI Assistant Chat**
- Chat with OpenAI's GPT-3.5 Turbo
- Email writing and refinement
- Text professionalization
- Message shortening and expansion
- Full chat history with persistent storage
- Email draft editor and direct sending

### 3. **Friends Management**
- Add, edit, and delete friends
- Store name, email, and phone number
- Search and filter friends
- Quick email button for each friend
- Beautiful card-based layout

### 4. **To-Do List**
- Create tasks with priorities (Low, Medium, High)
- Set due dates for tasks
- Mark tasks as complete/incomplete
- Filter by status (All, Active, Completed)
- Task statistics
- Quick add from dashboard

### 5. **Budget Tracker**
- Set monthly budget limit
- Track daily expenses
- Categorize spending (Food, Travel, Shopping, Entertainment, Utilities, Other)
- Visual budget progress bar
- Chart.js pie chart for spending by category
- Real-time spent vs remaining calculation
- Detailed expense list with timestamps

### 6. **User Interface**
- Dark theme with bright, high-contrast text
- Glass-morphism effects with blur and transparency
- Fully responsive (Mobile, Tablet, Desktop)
- Fixed sidebar navigation on all pages
- Smooth animations and transitions
- Active page highlighting
- Theme toggle (Dark/Light)
- Sidebar collapse on mobile with hamburger menu

## 🛠 Tech Stack

### **Frontend**
- HTML5
- CSS3 (Grid, Flexbox, Animations)
- Vanilla JavaScript (No frameworks)
- Chart.js for data visualization

### **Backend**
- Node.js
- Express.js
- MongoDB with Mongoose
- OpenAI API (GPT-3.5 Turbo)
- Nodemailer
- CORS
- dotenv for environment management

## 📁 Project Structure

```
project/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── config/
│   │   ├── database.js
│   │   └── openai.js
│   ├── models/
│   │   ├── Friend.js
│   │   ├── Todo.js
│   │   ├── Expense.js
│   │   └── Budget.js
│   ├── routes/
│   │   ├── friends.js
│   │   ├── todos.js
│   │   ├── budget.js
│   │   ├── chat.js
│   │   └── email.js
│   └── controllers/
│       ├── friendController.js
│       ├── todoController.js
│       ├── budgetController.js
│       ├── chatController.js
│       └── emailController.js
├── frontend/
│   ├── pages/
│   │   ├── dashboard.html
│   │   ├── chat.html
│   │   ├── friends.html
│   │   ├── todo.html
│   │   └── budget.html
│   ├── css/
│   │   ├── style.css (global styles)
│   │   └── sidebar.css
│   ├── js/
│   │   ├── api.js
│   │   ├── sidebar.js
│   │   ├── dashboard.js
│   │   ├── chat.js
│   │   ├── friends.js
│   │   ├── todo.js
│   │   └── budget.js
│   └── assets/
│       └── icons/
├── .env.example
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- OpenAI API key
- Gmail account (for email sending)

### 1. Clone & Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env and add your configuration
# - MONGODB_URI: Your MongoDB connection string
# - OPENAI_API_KEY: Your OpenAI API key
# - EMAIL_USER: Your Gmail address
# - EMAIL_PASS: Your Gmail app password (not regular password)
```

### 2. Setup MongoDB

**Option A: Local MongoDB**
```bash
# Make sure MongoDB is running
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Add to .env as MONGODB_URI

### 3. Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com)
2. Sign up or log in
3. Create an API key
4. Add to .env as OPENAI_API_KEY

### 4. Setup Gmail for Email Sending

1. Go to [Google Account Settings](https://myaccount.google.com/security)
2. Enable 2-Factor Authentication
3. Go to App Passwords
4. Generate an App Password for "Mail" and "Windows Computer"
5. Use this password as EMAIL_PASS in .env (not your regular Gmail password)

### 5. Start Backend

```bash
# From backend directory
npm start
# Or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:3000`

### 6. Serve Frontend

```bash
# Option A: Using Python (if installed)
# From frontend directory
python -m http.server 8080

# Option B: Using Node Live Server
npx live-server frontend

# Option C: Using VS Code Live Server Extension
# Right-click on dashboard.html > Open with Live Server
```

Access the app at `http://localhost:8080/pages/dashboard.html`

## 📡 API Endpoints

### Friends
- `GET /api/friends` - Get all friends
- `GET /api/friends/:id` - Get single friend
- `POST /api/friends` - Create friend
- `PUT /api/friends/:id` - Update friend
- `DELETE /api/friends/:id` - Delete friend

### Todos
- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get single todo
- `POST /api/todos` - Create todo
- `PUT /api/todos/:id` - Update todo
- `PATCH /api/todos/:id/toggle` - Toggle completion
- `DELETE /api/todos/:id` - Delete todo

### Budget
- `GET /api/budget/current` - Get current budget
- `PUT /api/budget/current` - Update budget limit
- `GET /api/budget/expenses/all` - Get all expenses
- `GET /api/budget/expenses/month` - Get month expenses
- `POST /api/budget/expenses` - Create expense
- `DELETE /api/budget/expenses/:id` - Delete expense
- `GET /api/budget/summary/spending` - Get spending by category

### Chat
- `POST /api/chat` - Send message to AI

### Email
- `POST /api/email/send` - Send email

## 🎨 Color Scheme

- **Primary Background**: `#0a0a0a` to `#1a1a2e` gradient
- **Card Background**: `#1e1e2e` with 0.95 opacity
- **Text Primary**: `#ffffff` (bright white)
- **Text Secondary**: `#b0b0b0` (light gray)
- **Accent Primary**: `#667eea`
- **Accent Secondary**: `#764ba2`
- **Success**: `#4caf50`
- **Warning**: `#ff9800`
- **Danger**: `#f44336`
- **Glass Effect**: `backdrop-filter: blur(10px)`

## 🔐 Security Notes

1. Never commit `.env` file to version control
2. Keep API keys secure on client-side
3. Use HTTPS in production
4. Implement authentication for user data
5. Rate limit API endpoints
6. Validate all user inputs
7. Use CORS properly in production

## 📱 Responsive Design

- **Desktop (≥1024px)**: Full sidebar visible (280px width)
- **Tablet (768px-1023px)**: Sidebar collapsed to icons (80px), expands on hover
- **Mobile (<768px)**: Sidebar hidden, accessible via hamburger menu

## 🚀 Production Deployment

### Backend (Heroku)
```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set OPENAI_API_KEY=your_key
heroku config:set MONGODB_URI=your_mongo_uri
heroku config:set EMAIL_USER=your_email
heroku config:set EMAIL_PASS=your_pass

# Deploy
git push heroku main
```

### Frontend (Netlify)
1. Build frontend files
2. Push to Git repository
3. Connect to Netlify
4. Set `API_BASE` to production backend URL
5. Deploy

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Check MongoDB credentials if using Atlas

### "OpenAI API Error"
- Verify API key is correct
- Check API quota and billing
- Ensure API key has access to GPT-3.5 Turbo

### "Email not sending"
- Check EMAIL_USER and EMAIL_PASS are correct
- Ensure Gmail has 2FA enabled and app password generated
- Check recipients email is valid

### "CORS Error"
- Verify frontend and backend URLs match
- Check CORS configuration in server.js
- Frontend URL should be http://localhost:8080

## 📊 Database Schema

### Friend
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  createdAt: Date
}
```

### Todo
```javascript
{
  _id: ObjectId,
  title: String,
  completed: Boolean,
  priority: String, // 'Low', 'Medium', 'High'
  dueDate: Date,
  createdAt: Date
}
```

### Expense
```javascript
{
  _id: ObjectId,
  amount: Number,
  category: String,
  description: String,
  date: Date
}
```

### Budget
```javascript
{
  _id: ObjectId,
  monthlyLimit: Number,
  month: Number,
  year: Number,
  createdAt: Date
}
```

## 📚 Future Enhancements

- [ ] User authentication and authorization
- [ ] Multi-user support
- [ ] Dark/Light theme persistence
- [ ] Data export (CSV, PDF)
- [ ] Mobile app (React Native)
- [ ] Advanced analytics and reports
- [ ] Recurring expenses
- [ ] Task reminders and notifications
- [ ] Voice commands
- [ ] Cloud backup and sync
- [ ] Integration with calendar
- [ ] Multiple budget categories per expense
- [ ] Receipt upload and OCR

## 📝 License

MIT License - Feel free to use this project for personal or commercial purposes

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 💬 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Check MongoDB and OpenAI documentation
4. Create an issue in the repository

## 🎉 Enjoy Your AI Life Assistant!

This application is designed to help you manage your digital life efficiently. Use it daily, customize it to your needs, and enjoy the power of AI assistance combined with smart task and budget management!

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**Status**: Production Ready ✅
=======
# AI-Smart-Mirror
Smart Mirror AI is an AI-powered productivity dashboard with real-time weather, time, and location APIs, AI email generation, friend management, TODO lists, and wallet tracking. Built using the MEAN stack with a simple HTML frontend for real-world daily life management.
>>>>>>> d7942f51463f424e64505267988c750efe8b3c84
