# SpendWise – MERN Expense Manager

## 1. Project Name and Description

SpendWise is a personal expense management application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application helps users manage income and expenses through a modern dashboard. It provides transaction management, financial summaries, spending analytics, and category-wise expense tracking.

## 2. Features and Functionality

- **Dashboard:** Displays total balance, income, expenses, and recent transactions.
- **Transaction Management:** Add, edit, and delete income and expense records.
- **Expense Analytics:** Interactive charts to understand financial activity.
- **Category Breakdown:** View spending across different categories.
- **Search:** Search transactions by title.
- **Filters:** Filter transactions by type, category, and month.
- **Notifications:** In-app notifications for transaction-related activities.
- **Responsive UI:** Modern interface designed for different screen sizes.
- **Database Integration:** Store and retrieve transaction records using MongoDB.

## 3. Technologies Used

**Frontend**

- React.js
- Vite
- JavaScript
- CSS
- Axios
- Recharts
- Lucide React

**Backend**

- Node.js
- Express.js
- Mongoose
- REST APIs
- CORS
- dotenv

**Database**

- MongoDB

**Development Tools**

- Visual Studio Code
- Git and GitHub
- Code0 (planned for code review and debugging)

## 4. Application Architecture

SpendWise follows a client-server architecture.

- **Frontend:** React manages the dashboard, forms, charts, and user interactions.
- **Backend:** Express.js and Node.js handle API requests, validation, and application logic.
- **Database:** MongoDB stores transaction records, while Mongoose manages database operations.
- **Communication:** Axios connects the frontend with backend REST APIs.

### Project Structure

```text
SpendWise/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── screenshots/
├── package.json
├── .gitignore
└── README.md
```

## 5. Setup and Installation Instructions

### Prerequisites

- Node.js and npm
- MongoDB
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/yharsh04/spendwise.git
cd spendwise
```

### Step 2: Install Dependencies

```bash
npm run install:all
```

### Step 3: Configure Environment Variables

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/spendwise
CLIENT_ORIGIN=http://localhost:5173
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Ensure MongoDB is running before starting the application.

## 6. Instructions to Run the Application

From the project root directory:

```bash
npm run dev
```

This starts both the frontend and backend development servers.

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:5000](http://localhost:5000)

### API Endpoints

| Method | Endpoint                | Description             |
| ------ | ----------------------- | ----------------------- |
| GET    | `/api/transactions`     | Fetch transactions      |
| POST   | `/api/transactions`     | Create a transaction    |
| PUT    | `/api/transactions/:id` | Update a transaction    |
| DELETE | `/api/transactions/:id` | Delete a transaction    |
| GET    | `/api/summary`          | Fetch financial summary |
| GET    | `/api/health`           | Check server health     |

## 7. Screenshots or a Short Demonstration

### Dashboard
![SpendWise Dashboard](screenshots/dashboard.png)

### Add Transaction
![Add Transaction](screenshots/add-transaction.png)

### Transaction Management
![Transaction Management](screenshots/transactions.png)

### Notifications
![Notifications](screenshots/notifications.png)


## **8. AI Development Experience – Code0**

Code0 was used as an AI-assisted development tool during the development of SpendWise. It helped me understand the existing codebase, investigate development issues, explore possible solutions and improve application functionality. I used AI assistance to investigate problems and reviewed the suggested implementations to ensure that the application behaved as expected.

**Experience with Code0**

Working with Code0 helped me:

- Understand the existing repository and project structure.
- Investigate React runtime errors.
- Understand frontend and backend integration.
- Explore component state management and event handling.
- Investigate implementation issues and possible solutions.
- Improve my debugging and development workflow.

An important learning experience was understanding that AI-generated code should not be accepted blindly. Changes need to be reviewed, tested and understood by the developer.



**9. Specific Tasks Where Code0 Was Used During Development**

**Task 1: Understanding the Project Structure**
*Problem:* The application had separate frontend and backend directories, so I needed to understand how React components, Express routes, database models and API calls were connected.
*Code0 Usage:* I used Code0 to inspect the repository structure and the relationships between files.
*Outcome:* I better understood the architecture and could identify the relevant files when making changes.

**Task 2: Debugging React Runtime Errors**
*Problem:* `React is not defined` errors in `App.jsx`, `TransactionTable.jsx` and `TransactionModal.jsx` caused blank screens.
*Code0 Usage:* I investigated the JSX rendering errors and examined component imports and related runtime issues.
*Outcome:* I corrected the files by importing React properly, and the components rendered successfully.

**Task 3: Transaction Management and API Integration**
*Problem:* The application needed to create, retrieve, edit and delete records while keeping the dashboard synchronized.
*Code0 Usage:* I used Code0 to investigate the frontend-to-backend request flow, transaction operations and API implementation.
*Outcome:* I better understood how React, Axios, Express routes, Mongoose and MongoDB work together to manage transaction data.

**Task 4: Implementing Functional Notifications**
*Problem:* The notification bell was only a visual element and did nothing when clicked.
*Code0 Usage:* I explored component state management and event handling to make it functional.
*Outcome:* I implemented a panel that opens from the bell icon and shows activity when transactions are added, updated or deleted.

**Task 5: Application Debugging and Functional Verification**
*Problem:* Transaction operations, dashboard updates and database communication needed to be checked together.
*Code0 Usage:* I used Code0-assisted investigation to review the implementation logic and find areas needing more verification.
*Outcome:* I checked transactions, dashboard updates, notifications, API connectivity and MongoDB persistence through functional testing.Limitations

- The current application follows a single-user model and does not include authentication.
- Notifications are stored in frontend state and disappear after refreshing the page.
- MongoDB is configured locally by default.



### Future Improvements

- User authentication and individual accounts.
- Persistent notifications.
- Monthly budgets and spending limits.
- Export transactions to CSV or PDF.
- Cloud database deployment.

---

**Developed by Harsh Yadav**

B.Tech – Computer Science and Engineering
