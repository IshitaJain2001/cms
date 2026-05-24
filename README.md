# Clinic Management System (MERN)

A comprehensive multi-tenant clinic/hospital management system with role-based access control, subscription model, and advanced analytics. Built using the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 🌟 Features

### Multi-Tenant Architecture
- **Super Admin**: Manage multiple clinics/hospitals, view system-wide analytics, manage subscriptions
- **Clinic Admin**: Manage clinic staff, view clinic-specific analytics, configure settings
- **Receptionist**: Register patients, book appointments based on doctor availability
- **Doctor**: View appointments, create prescriptions (medicines and tests), manage patient consultations
- **Pharmacist**: Manage medicine inventory, dispense medicines based on prescriptions
- **Lab Technician**: Manage test inventory, update test results

### Core Modules
- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **Clinic Management**: Register, update, and manage clinics with subscription plans
- **Staff Management**: Add, update, and manage staff by Clinic Admin
- **Patient Management**: Register patients, maintain patient history
- **Appointment Management**: Book, reschedule, cancel appointments with doctor slot management
- **Prescription Management**: Doctors can prescribe medicines and tests
- **Pharmacy Module** (Optional per clinic): Inventory management, prescription handling
- **Lab Module** (Optional per clinic): Test inventory, test request and result management
- **Subscription Model**: Clinics join via subscription plans (Basic, Pro, Enterprise)
- **Analytics Dashboard**: Revenue, staff, and patient analytics per clinic and system-wide

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React.js** - UI framework
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling (via CDN)

## 📁 Project Structure

```
cms/
├── backend/
│   ├── controllers/       # Route controllers
│   │   ├── authController.js
│   │   ├── clinicController.js
│   │   ├── userController.js
│   │   ├── patientController.js
│   │   ├── appointmentController.js
│   │   ├── prescriptionController.js
│   │   ├── inventoryController.js
│   │   ├── subscriptionController.js
│   │   └── analyticsController.js
│   ├── middleware/        # Custom middleware
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/           # Mongoose models
│   │   ├── User.js
│   │   ├── Clinic.js
│   │   ├── Patient.js
│   │   ├── Appointment.js
│   │   ├── Prescription.js
│   │   ├── Inventory.js
│   │   ├── Subscription.js
│   │   └── Analytics.js
│   ├── routes/           # API routes
│   │   ├── auth.js
│   │   ├── clinics.js
│   │   ├── users.js
│   │   ├── patients.js
│   │   ├── appointments.js
│   │   ├── prescriptions.js
│   │   ├── inventory.js
│   │   ├── subscriptions.js
│   │   └── analytics.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   │   └── ProtectedRoute.js
│   │   ├── context/      # React Context
│   │   │   └── AuthContext.js
│   │   ├── pages/        # Page components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── superadmin/
│   │   │   │   ├── ClinicManagement.js
│   │   │   │   └── Analytics.js
│   │   │   ├── clinicadmin/
│   │   │   │   └── StaffManagement.js
│   │   │   ├── receptionist/
│   │   │   │   ├── PatientRegistration.js
│   │   │   │   └── AppointmentBooking.js
│   │   │   ├── doctor/
│   │   │   │   └── DoctorAppointments.js
│   │   │   ├── pharmacist/
│   │   │   │   └── PharmacyInventory.js
│   │   │   └── labtech/
│   │   │       ├── LabInventory.js
│   │   │       └── TestRequests.js
│   │   ├── utils/        # Utility functions
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── App.css
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── public/
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd cms
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
```

3. **Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your configuration
```

### Configuration

#### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/clinicms
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Running the Application

1. **Start MongoDB**
```bash
# Make sure MongoDB is running on your system
# Default: mongodb://localhost:27017
```

2. **Start Backend Server**
```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

3. **Start Frontend Server**
```bash
cd frontend
npm start
# Application runs on http://localhost:3000
```

## 👥 User Roles & Responsibilities

### Super Admin
- Register and manage clinics/hospitals
- View system-wide analytics (revenue, staff, patients)
- Manage subscriptions and billing
- Monitor overall system performance

### Clinic Admin
- Manage clinic staff (Doctors, Receptionists, Pharmacists, Lab Technicians)
- View clinic-specific analytics
- Configure clinic settings
- Manage clinic subscription

### Receptionist
- Register new patients
- Book appointments based on doctor availability
- View appointment schedules
- Manage patient information

### Doctor
- View scheduled appointments
- Consult patients
- Create prescriptions (medicines and tests)
- View patient history

### Pharmacist (if Pharmacy module enabled)
- Manage medicine inventory
- Receive prescriptions from doctors
- Dispense medicines to patients
- Track stock levels

### Lab Technician (if Lab module enabled)
- Manage test inventory
- Receive test requests from doctors
- Update test results
- Track test kit availability

## 📊 Data Flow Example

1. **Patient Registration**
   - Receptionist registers patient → Patient record created in database

2. **Appointment Booking**
   - Receptionist selects patient and doctor → Checks available slots → Books appointment

3. **Doctor Consultation**
   - Doctor views appointment → Consults patient → Creates prescription (medicines/tests)

4. **Prescription Processing**
   - Prescription sent to Pharmacist (if pharmacy exists) → Patient collects medicines
   - Test request sent to Lab Technician (if lab exists) → Results updated in patient record

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Clinics (Super Admin)
- `POST /api/clinics` - Create clinic
- `GET /api/clinics` - Get all clinics
- `GET /api/clinics/:id` - Get clinic by ID
- `PUT /api/clinics/:id` - Update clinic
- `DELETE /api/clinics/:id` - Delete clinic
- `GET /api/clinics/:id/staff` - Get clinic staff

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Patients
- `POST /api/patients` - Register patient
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Appointments
- `POST /api/appointments` - Book appointment
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/slots` - Get doctor's available slots
- `GET /api/appointments/:id` - Get appointment by ID
- `PUT /api/appointments/:id` - Update appointment
- `PATCH /api/appointments/:id/cancel` - Cancel appointment

### Prescriptions
- `POST /api/prescriptions` - Create prescription (Doctor only)
- `GET /api/prescriptions` - Get all prescriptions
- `GET /api/prescriptions/:id` - Get prescription by ID
- `GET /api/prescriptions/patient/:patientId` - Get prescriptions by patient

### Inventory
- `POST /api/inventory` - Add inventory item
- `GET /api/inventory` - Get all inventory
- `GET /api/inventory/type/:type` - Get inventory by type (medicine/test)
- `PUT /api/inventory/:id` - Update inventory item
- `DELETE /api/inventory/:id` - Delete inventory item
- `POST /api/inventory/dispense` - Dispense medicine (Pharmacist only)

### Subscriptions
- `POST /api/subscriptions` - Create subscription (Super Admin only)
- `GET /api/subscriptions` - Get all subscriptions
- `GET /api/subscriptions/:id` - Get subscription by ID
- `PUT /api/subscriptions/:id` - Update subscription
- `GET /api/subscriptions/check/status` - Check subscription status

### Analytics
- `GET /api/analytics/revenue` - Generate revenue analytics
- `GET /api/analytics/staff` - Generate staff analytics
- `GET /api/analytics/patient` - Generate patient analytics
- `GET /api/analytics` - Get all analytics
- `GET /api/analytics/dashboard/overview` - Get dashboard overview

## 🔒 Security Features

- JWT-based authentication
- Role-based access control (RBAC)
- Password hashing with bcryptjs
- Protected routes for sensitive operations
- Data isolation per clinic (multi-tenancy)
- Input validation and sanitization

## 📈 Analytics & Reporting

### Revenue Analytics
- Total revenue per clinic
- Subscription count and value
- Revenue trends over time

### Staff Analytics
- Total staff count per clinic
- Staff breakdown by role (Doctors, Receptionists, Pharmacists, Lab Technicians)
- Staff activity metrics

### Patient Analytics
- Total patients per clinic
- Appointment statistics (total, completed, cancelled, booked)
- Patient registration trends

## 💳 Subscription Model

Clinics can subscribe to different plans:
- **Basic**: Essential features for small clinics
- **Pro**: Advanced features for growing clinics
- **Enterprise**: Full feature set for large hospitals

Subscription features:
- Plan-based pricing
- Subscription period management
- Automatic status tracking
- Revenue tracking

## 🧪 Testing

To test the application:
1. Start MongoDB
2. Start the backend server
3. Start the frontend server
4. Navigate to http://localhost:3000
5. Register a Super Admin account first
6. Create clinics and add staff as needed

## 📝 Development Notes

### Adding New Features
1. Create/update Mongoose models in `backend/models/`
2. Create controllers in `backend/controllers/`
3. Create routes in `backend/routes/`
4. Add routes to `backend/server.js`
5. Create frontend components in `frontend/src/pages/`
6. Add routes to `frontend/src/App.js`
7. Update dashboard navigation as needed

### Database Schema
- **User**: name, email, password, role, clinic, isActive
- **Clinic**: name, address, subscription, isActive
- **Patient**: name, email, phone, dob, gender, address, clinic, registeredBy
- **Appointment**: patient, doctor, clinic, date, slot, status
- **Prescription**: appointment, doctor, patient, medicines, tests, diagnosis
- **Inventory**: clinic, name, quantity, type (medicine/test), updatedBy
- **Subscription**: clinic, plan, startDate, endDate, amount, isActive
- **Analytics**: clinic, type (revenue/staff/patient), data, date

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 📞 Support

For support, please open an issue in the repository or contact the development team.

---

**Built with ❤️ using MERN Stack**
