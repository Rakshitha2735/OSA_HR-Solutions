# OSA HR Solutions - Frontend

A comprehensive React-based Human Resources Management System frontend with modern UI/UX.

## Features

- User authentication (Login/Signup)
- Protected routes with authentication
- Employee management
- Leave request management
- Payroll management
- Responsive design
- API integration with backend

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. **Navigate to the frontend directory:**

```bash
cd osa-hr-ui
```

2. **Install dependencies:**

```bash
npm install
```

3. **Create a `.env` file (optional):**

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Running the Application

**Development mode:**

```bash
npm start
```

This runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

**Build for production:**

```bash
npm run build
```

**Run tests:**

```bash
npm test
```

## Project Structure

```
osa-hr-ui/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   ├── Dashboard.js
│   │   ├── EmployeeManagement.js
│   │   ├── LeaveManagement.js
│   │   ├── Payroll.js
│   │   ├── ProtectedRoute.js
│   │   ├── Form.css
│   │   ├── Dashboard.css
│   │   ├── EmployeeManagement.css
│   │   ├── LeaveManagement.css
│   │   └── Payroll.css
│   ├── context/
│   │   └── AuthContext.js
│   ├── utils/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Key Components

### Login Component
- Email and password validation
- User authentication
- Error handling

### Signup Component
- User registration
- Password confirmation
- Form validation

### Dashboard
- Welcome message
- Menu navigation to all modules
- Quick statistics

### Employee Management
- View all employees
- Add new employees
- Edit employee details
- Delete employees

### Leave Management
- Request leave
- View leave requests
- Approve/Reject leave requests
- Leave status tracking

### Payroll Management
- Create payroll records
- Update payroll information
- Generate payslips
- View payroll history

## Authentication

The app uses JWT (JSON Web Tokens) for authentication. Tokens are stored in localStorage and automatically included in API requests.

## API Integration

All API calls are made through the `api.js` utility module. The base URL can be configured through the `REACT_APP_API_URL` environment variable.

### API Endpoints Used:

**Authentication:**
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user

**Employees:**
- `GET /employees` - Get all employees
- `POST /employees` - Create employee
- `PUT /employees/:id` - Update employee
- `DELETE /employees/:id` - Delete employee

**Leaves:**
- `GET /leaves` - Get all leaves
- `POST /leaves` - request leave
- `PUT /leaves/:id/approve` - Approve leave
- `PUT /leaves/:id/reject` - Reject leave

**Payroll:**
- `GET /payroll` - Get payroll records
- `POST /payroll` - Create payroll
- `GET /payroll/:id/slip` - Generate payslip

## Dependencies

- React 19.2.4
- React Router DOM 7.13.0
- Axios 1.6.2
- React Testing Library

## Development

- Components use React Hooks (useState, useContext, useEffect)
- Context API for state management
- Axios for HTTP requests
- CSS for styling (no CSS-in-JS required)

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from create-react-app (not recommended)

## Browser Support

- Chrome
- Firefox
- Safari
- Edge

## License

ISC

---

**Note:** Make sure the backend server is running on `http://localhost:5000` before starting the frontend.
