# SpendWise – MERN Expense Manager

A modern, full-stack expense management application built using the MERN stack. SpendWise helps users track income and expenses, manage transactions, monitor spending patterns, and understand their financial activity through an interactive dashboard.

## Features

- **Dashboard:** View total balance, income, expenses, and recent financial activity.
- **Transaction Management:** Add, edit, and delete income and expense transactions.
- **Interactive Analytics:** Visualize financial activity through charts and category-wise breakdowns.
- **Search Transactions:** Quickly find transactions by title.
- **Filtering:** Filter transactions by type, category, and month.
- **Notifications:** Receive in-app notifications when transactions are added, updated, or deleted.
- **Responsive Interface:** Clean and modern interface designed for different screen sizes.
- **MongoDB Integration:** Store and retrieve transaction data from a database.

## Technologies Used

### Frontend
- React.js
- Vite
- Axios
- Recharts
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

## Application Architecture

SpendWise follows a client-server architecture.

```text
SpendWise/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TransactionModal.jsx
│   │   │   └── TransactionTable.jsx
│   │   ├── utils/
│   │   │   └── format.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── models/
│   │   └── Transaction.js
│   ├── routes/
│   │   └── transactions.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── server.js
│   └── package.json
│
├── package.json
└── README.md
```

### How It Works

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Express backend.
3. Express processes requests and communicates with MongoDB through Mongoose.
4. MongoDB stores transaction information.
5. The backend returns the requested data to the frontend.
6. React updates the dashboard and transaction list.

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB Community Server
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd spendwise-expense-manager
```

### 2. Install Dependencies

Run this command from the project root:

```bash
npm run install:all
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/spendwise
CLIENT_ORIGIN=http://localhost:5173
```

Create another `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Make sure MongoDB is running before starting the application.

### 4. Run the Application

From the project root, execute:

```bash
npm run dev
```

The application will run at:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/transactions` | Retrieve transactions |
| POST | `/api/transactions` | Create a transaction |
| PUT | `/api/transactions/:id` | Update a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |
| GET | `/api/summary` | Retrieve financial summary |
| GET | `/api/health` | Check server health |

## Testing

The following major workflows should be tested:

- Add a new income transaction.
- Add a new expense transaction.
- Edit an existing transaction.
- Delete a transaction.
- Verify that dashboard totals update correctly.
- Search for transactions.
- Apply transaction filters.
- Refresh the application and verify database persistence.
- Check notifications after adding, editing, and deleting transactions.
- Verify that the application handles invalid inputs and API errors.

## Screenshots and Demonstration

Add screenshots of the working application in this section.

Suggested screenshots:

1. Main dashboard
2. Add transaction form
3. Transaction history
4. Analytics and category breakdown
5. Notification panel

You can also add a short screen-recording or demonstration video link here.

## AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during the development process.

The objective was to use AI assistance for understanding code, identifying issues, improving implementation, and reviewing the application while independently checking the generated changes.

### Code0 Tasks

Document the actual tasks performed using Code0:

1. **[Task 1 – Actual task performed]**
   - Problem: [Describe the issue or requirement.]
   - Code0 assistance: [Explain how Code0 helped.]
   - Verification: [Explain how the changes were checked.]

2. **[Task 2 – Actual task performed]**
   - Problem: [Describe the issue or requirement.]
   - Code0 assistance: [Explain how Code0 helped.]
   - Verification: [Explain how the changes were checked.]

3. **[Task 3 – Actual task performed]**
   - Problem: [Describe the issue or requirement.]
   - Code0 assistance: [Explain how Code0 helped.]
   - Verification: [Explain how the changes were checked.]

### What I Learned

Using AI-assisted development helped me explore unfamiliar code, investigate errors, understand implementation choices, and improve my debugging workflow.

I also reviewed and tested the changes rather than relying entirely on generated code. This helped me understand the application's frontend, backend, API communication, and database integration.

## Current Limitations

- The application currently uses a single-user model without authentication.
- Notifications are maintained in frontend state and are not persisted after a page refresh.
- MongoDB must be available locally unless the database configuration is changed to use a hosted instance.

## Future Improvements

- User authentication and individual accounts.
- Persistent notifications.
- Monthly budgets and spending limits.
- Export transactions to CSV or PDF.
- Recurring transactions.
- Improved financial reports and analytics.

## Author

**Harsh Yadav**

B.Tech – Computer Science and Engineering

GitHub: [YOUR_GITHUB_PROFILE_URL]

LinkedIn: [YOUR_LINKEDIN_PROFILE_URL]

---

*SpendWise is a learning and development project built to demonstrate full-stack development using the MERN stack.*