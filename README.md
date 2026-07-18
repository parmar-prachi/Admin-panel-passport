# 🚀 Full Admin Panel — Node.js MVC

A complete role-based **Admin Panel** built using **Node.js, Express.js, MongoDB, EJS, Passport.js, Express Session, and Bootstrap**.

This project demonstrates a real-world MVC-based admin management system with authentication, role-based access control, user management, profile completion, image uploads, password reset using OTP, category management, product management, and order management.

---

## 🛠️ Tech Stack

### Backend

* 🟢 Node.js
* 🚂 Express.js
* 🍃 MongoDB
* 🧩 Mongoose

### Authentication & Security

* 🔐 Passport.js
* 🛡️ Passport Local Strategy
* 🍪 Express Session
* 🔑 Bcrypt.js
* 💬 Connect Flash
* 📧 Nodemailer
* 🔒 Environment Variables using dotenv

### Frontend

* 🎨 HTML5
* 🎨 CSS3
* 🧱 Bootstrap
* ⚡ JavaScript
* 📄 EJS Templates
* 🎯 Bootstrap Icons

### File Upload

* 📁 Multer
* 🖼️ User Profile Image Upload

---

# ✨ Main Features

## 🔐 Authentication System

* 📝 User Registration
* 🔑 User Login
* 🚪 User Logout
* 🔒 Password Hashing using Bcrypt
* 🛡️ Passport Local Authentication
* 🍪 Session-Based Authentication
* 🚫 Protected Routes
* 💬 Flash Messages

---

## 🔑 Forgot Password System

Users can reset their password using email OTP.

### Flow

```text
User enters email
        ↓
System checks user in MongoDB
        ↓
Generate OTP
        ↓
Store OTP and expiry time
        ↓
Send OTP using Nodemailer
        ↓
User enters OTP
        ↓
OTP verification
        ↓
Reset Password Page
        ↓
Hash New Password
        ↓
Update Existing User
        ↓
Redirect to Login
```

---

## 👥 User Management

* ➕ Add User
* 📋 View All Users
* 👁️ View Single User
* ✏️ Edit User
* 🗑️ Delete User
* 🔍 Search Users
* 📊 User Status
* 🟢 Active Users
* 🔴 Inactive Users
* 🖼️ Profile Image Upload
* 👤 Profile Completion
* 🔐 Role Management

### User Profile Fields

```text
First Name
Last Name
Username
Email
Password
Mobile
Gender
Date of Birth
Age
Address
City
State
Pincode
Education
Occupation
Hobbies
Joining Date
Status
Profile Image
Role
```

---

# 👑 Role-Based Access Control

The project contains four user roles:

```text
👑 Super Admin
      ↓
🛡️ Admin
      ↓
📊 Manager
      ↓
👤 Employee
```

### Role Permission System

| Current User Role | Can Assign               |
| ----------------- | ------------------------ |
| 👑 Super Admin    | Admin, Manager, Employee |
| 🛡️ Admin         | Manager, Employee        |
| 📊 Manager        | Employee                 |
| 👤 Employee       | No Role                  |

Role permissions are checked on both:

* 🎨 Frontend — Dropdown Options
* 🔐 Backend — Server-Side Validation

This prevents unauthorized users from manually changing their role through browser tools or direct requests.

---

# 🗂️ Category Management

* ➕ Add Category
* 📋 View Categories
* ✏️ Edit Category
* 🗑️ Delete Category
* 🔄 Update Category Status

---

# 📁 Sub-Category Management

Sub-categories belong to a parent category.

```text
Category
    ↓
Sub Category
```

Example:

```text
Electronics
    ↓
Mobile Phones
    ↓
Smartphones
```

Features:

* ➕ Add Sub-Category
* ✏️ Edit Sub-Category
* 🗑️ Delete Sub-Category
* 🔗 Category Relationship

---

# 📂 Extra Sub-Category Management

The project supports a three-level category structure:

```text
Category
    ↓
Sub Category
    ↓
Extra Sub Category
```

Example:

```text
Electronics
    ↓
Mobile Phones
    ↓
Android Phones
```

---

# 🛍️ Product Management

* ➕ Add Product
* 📋 View Products
* ✏️ Edit Product
* 🗑️ Delete Product
* 🖼️ Product Image Upload
* 🔗 Category Selection
* 🔗 Sub-Category Selection
* 🔗 Extra Sub-Category Selection
* 🏷️ SKU Management
* 💰 Price Management
* 📦 Stock Management
* 🟢 Product Status
* 🔍 Search Products
* 📄 Pagination
* 🎯 Status Filtering

### Product Relationship

```text
Category
    ↓
Sub Category
    ↓
Extra Sub Category
    ↓
Product
```

---

# 📦 Order Management

The project is structured to support:

* 🛒 Order Records
* 👤 Customer Information
* 📦 Product Information
* 💰 Order Amount
* 📊 Order Status
* 🔄 Order Management

---

# 📊 Dashboard

The admin dashboard provides an overview of the system.

### Dashboard Statistics

```text
👥 Total Users
📂 Total Categories
📁 Total Sub-Categories
🛍️ Total Products
📦 Total Orders
```

The dashboard can also display:

* 📈 User Statistics
* 📊 Product Statistics
* 🟢 Active/Inactive Data
* 📉 System Overview
* 📊 Charts and Graphs

---

# 📁 Project Folder Structure

```text
Admin-Panel-session/
│
├── 📁 config/
│   ├── 🗄️ db.js
│   └── 🔐 passport.js
│
├── 📁 controllers/
│   ├── 📊 dashboardController.js
│   ├── 🔐 authController.js
│   ├── 👥 userController.js
│   ├── 👤 profileController.js
│   ├── 👑 adminController.js
│   ├── 📂 categoryController.js
│   ├── 📁 subCategoryController.js
│   ├── 📁 extraSubCategoryController.js
│   ├── 🛍️ productController.js
│   └── 📦 orderController.js
│
├── 📁 middleware/
│   ├── 🔐 authMiddleware.js
│   ├── 👤 setAuthenticated.js
│   └── 🖼️ upload.js
│
├── 📁 models/
│   ├── 👤 User.js
│   ├── 👑 Admin.js
│   ├── 📂 Category.js
│   ├── 📁 SubCategory.js
│   ├── 📁 ExtraSubCategory.js
│   ├── 🛍️ Product.js
│   └── 📦 Order.js
│
├── 📁 routes/
│   ├── 🔐 authRoutes.js
│   ├── 📊 dashboardRoutes.js
│   ├── 👥 userRoutes.js
│   ├── 👤 profileRoutes.js
│   ├── 👑 adminRoutes.js
│   ├── 📂 categoryRoutes.js
│   ├── 📁 subCategoryRoutes.js
│   ├── 📁 extraSubCategoryRoutes.js
│   ├── 🛍️ productRoutes.js
│   └── 📦 orderRoutes.js
│
├── 📁 views/
│   │
│   ├── 📄 header.ejs
│   ├── 📄 footer.ejs
│   ├── 📄 navbar.ejs
│   ├── 📄 sidebar.ejs
│   ├── 💬 flash.ejs
│   │
│   ├── 📊 dashboard.ejs
│   │
│   ├── 🔐 Authentication
│   │   ├── signup.ejs
│   │   ├── signin.ejs
│   │   ├── forgot-password.ejs
│   │   ├── verify-otp.ejs
│   │   └── reset-password.ejs
│   │
│   ├── 👥 Users
│   │   ├── add-user.ejs
│   │   ├── table.ejs
│   │   ├── view.ejs
│   │   └── edit-user.ejs
│   │
│   ├── 👤 Profile
│   │   └── profile.ejs
│   │
│   ├── 👑 Admin
│   │   ├── add-admin.ejs
│   │   └── admin-list.ejs
│   │
│   ├── 📂 Categories
│   │   ├── add-category.ejs
│   │   ├── category-list.ejs
│   │   └── edit-category.ejs
│   │
│   ├── 📁 Sub Categories
│   │   ├── add-sub-category.ejs
│   │   ├── sub-category-list.ejs
│   │   └── edit-sub-category.ejs
│   │
│   ├── 📁 Extra Sub Categories
│   │   ├── add-extra-sub-category.ejs
│   │   ├── extra-sub-category-list.ejs
│   │   └── edit-extra-sub-category.ejs
│   │
│   ├── 🛍️ Products
│   │   ├── add-product.ejs
│   │   ├── product-list.ejs
│   │   └── edit-product.ejs
│   │
│   └── 📦 Orders
│       └── order-list.ejs
│
├── 📁 public/
│   ├── 🎨 css/
│   ├── ⚡ js/
│   └── 🖼️ images/
│
├── 📁 uploads/
│   └── 👥 users/
│
├── 📄 .env
├── 📄 .gitignore
├── 📄 package.json
├── 📄 package-lock.json
└── 🚀 app.js
```

---

# 🔄 Complete Application Data Flow

## 🚀 Application Startup

```text
Start Application
        ↓
Load Environment Variables
        ↓
Connect to MongoDB
        ↓
Create Express Application
        ↓
Configure EJS
        ↓
Load Static Files
        ↓
Configure Express Session
        ↓
Configure Flash Messages
        ↓
Initialize Passport
        ↓
Load Authentication Middleware
        ↓
Load Routes
        ↓
Start Server
```

---

# 🔐 Authentication Data Flow

## 📝 Registration

```text
Signup Form
    ↓
POST /register
    ↓
authController.register()
    ↓
Check Existing Email/Username
    ↓
Hash Password using Bcrypt
    ↓
Create User in MongoDB
    ↓
Flash Success Message
    ↓
Redirect to Signin
```

---

## 🔑 Login

```text
Signin Form
    ↓
POST /signin
    ↓
Passport Local Strategy
    ↓
Find User by Email/Username
    ↓
Compare Password using Bcrypt
    ↓
Serialize User into Session
    ↓
Create Login Session
    ↓
Redirect to Dashboard
```

---

## 🚪 Logout

```text
Logout Request
    ↓
Passport Logout
    ↓
Destroy Session
    ↓
Redirect to Signin
```

---

# 🔑 Password Reset Data Flow

```text
Forgot Password Page
        ↓
Enter Email
        ↓
Find User
        ↓
Generate OTP
        ↓
Save OTP + Expiry
        ↓
Send Email using Nodemailer
        ↓
Verify OTP
        ↓
Check OTP + Expiry
        ↓
Find Existing User
        ↓
Enter New Password
        ↓
Hash Password using Bcrypt
        ↓
Update Existing User
        ↓
Redirect to Signin
```

---

# 👥 User Update Data Flow

```text
Existing User
      ↓
Click Edit
      ↓
GET /users/edit/:id
      ↓
Find User by MongoDB ID
      ↓
Display Existing Data
      ↓
User Adds/Updates Profile Details
      ↓
Select Role
      ↓
Upload Image
      ↓
POST /users/edit/:id
      ↓
Multer Processes Image
      ↓
Check Role Permission
      ↓
Update Existing User Document
      ↓
Save to MongoDB
      ↓
Redirect to User Profile
```

### Important

The user is **not recreated**.

The same user document is updated:

```text
Existing User
    ↓
Same _id
    ↓
Same Email
    ↓
Same Username
    ↓
Same Password
    ↓
Additional Details Updated
```

---

# 🖼️ Image Upload Data Flow

```text
Select Image
      ↓
multipart/form-data
      ↓
Multer
      ↓
Create uploads/users Folder
      ↓
Generate Unique Filename
      ↓
Save Image
      ↓
Store Filename in MongoDB
      ↓
Display Image
```

Example:

```text
uploads/users/
    ↓
1784406656619-profile-image.jpeg
```

MongoDB:

```json
{
    "image": "1784406656619-profile-image.jpeg"
}
```

Display:

```text
/uploads/users/filename.jpeg
```

---

# 👑 Role Permission Data Flow

```text
Logged-in User
      ↓
req.user.role
      ↓
Check Permission
      ↓
Allowed Role?
   ↙       ↘
 YES       NO
 ↓         ↓
Update    Reject
Role      Request
```

Example:

```text
Super Admin
    ↓
Admin
Manager
Employee
```

```text
Admin
    ↓
Manager
Employee
```

```text
Manager
    ↓
Employee
```

```text
Employee
    ↓
No Role Assignment
```

---

# 🧩 MVC Architecture

This project follows the **MVC Architecture**.

```text
        🌐 Client
           ↓
        🛣️ Routes
           ↓
     🎮 Controllers
           ↓
       📦 Models
           ↓
      🍃 MongoDB
```

Response Flow:

```text
MongoDB
    ↓
Model
    ↓
Controller
    ↓
EJS View
    ↓
Browser
```

### Model

Responsible for:

* 🗄️ Database Schema
* 📦 Data Structure
* 🔗 Relationships
* ✅ Validation

### Controller

Responsible for:

* 🧠 Business Logic
* 🔐 Authentication
* 📝 CRUD Operations
* 📊 Data Processing

### Routes

Responsible for:

* 🛣️ URL Handling
* 🔗 Connecting Requests to Controllers
* 🛡️ Applying Middleware

### Views

Responsible for:

* 🎨 User Interface
* 📄 EJS Templates
* 📊 Tables
* 📝 Forms
* 🧭 Navigation

---

# 🛡️ Security Features

* 🔒 Password Hashing using Bcrypt
* 🔐 Session-Based Authentication
* 🛡️ Passport Local Strategy
* 🚫 Protected Routes
* 👑 Role-Based Authorization
* 🔑 OTP-Based Password Reset
* 📧 Secure Email Authentication
* 🌱 Environment Variables
* 🔒 Server-Side Permission Validation
* 🚫 Duplicate Email Prevention
* 🚫 Duplicate Username Prevention

---

# 📦 Installation

## 1️⃣ Clone Repository

```bash
git clone YOUR_REPOSITORY_URL
```

## 2️⃣ Navigate to Project

```bash
cd Admin-Panel-session
```

## 3️⃣ Install Dependencies

```bash
npm install
```

## 4️⃣ Create `.env`

```env
PORT=8000

MONGO_URI=your_mongodb_connection_string

SESSION_SECRET=your_session_secret

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_gmail_app_password
```

## 5️⃣ Start Application

```bash
npm start
```

or:

```bash
node app.js
```

Application:

```text
http://localhost:8000
```

---

# 📚 Learning Outcomes

Through this project, I learned and implemented:

* 🟢 Node.js Backend Development
* 🚂 Express.js
* 🏗️ MVC Architecture
* 🍃 MongoDB and Mongoose
* 🔐 Authentication
* 🛡️ Authorization
* 🧩 Passport.js
* 🍪 Sessions
* 🔑 Password Hashing
* 📧 Nodemailer
* 🔢 OTP Verification
* 🖼️ Multer File Uploads
* 🧠 CRUD Operations
* 🔗 MongoDB Relationships
* 📊 Dashboard Development
* 🎨 EJS Templating
* 🛡️ Role-Based Access Control
* 📁 Project Architecture
* 🐛 Debugging and Error Handling

---

# 🚀 Future Improvements

* 🔍 Advanced Search
* 📄 Server-Side Pagination
* 📊 Advanced Dashboard Analytics
* 🔔 Notification System
* 🧾 Invoice Generation
* 📦 Complete Order Processing
* 🔐 Two-Factor Authentication
* 🌐 REST API Integration
* 📱 Responsive Mobile UI
* ☁️ Cloud Image Storage
* 🚀 Production Deployment

---

# 👩‍💻 Author

**Prachi Parmar**

🎓 Bachelor of Commerce Graduate
💻 Full Stack Development Learner
🚀 Interested in Node.js, React.js, MongoDB, and Real-World Web Applications

---
REGISTER_PAGE :

<img width="1186" height="634" alt="register-page" src="https://github.com/user-attachments/assets/f9d619c9-91ae-4aa7-b702-59bf0987a798" />



LOGIN_PAGE :


<img width="1056" height="530" alt="login-page" src="https://github.com/user-attachments/assets/3bb8fb23-af7b-4f12-801f-a69505c213bf" />


USERS_LIST_PAGE :


<img width="1269" height="607" alt="table-page" src="https://github.com/user-attachments/assets/a89da1e7-3dd7-4236-9a82-24a8779e30ce" />



USER'S_PROFILE_DETAIS_PAGE :


<img width="1074" height="657" alt="add-details" src="https://github.com/user-attachments/assets/35730055-79b2-4341-8631-867c5dd2e868" />



SEND_OTP TO MAIL_PAGE :


<img width="1146" height="242" alt="send-otp" src="https://github.com/user-attachments/assets/0346e6ac-16fe-474b-873c-ff6b87dd7aac" />



VERIFY_OTP_PAGE :


<img width="1190" height="443" alt="verify-otp" src="https://github.com/user-attachments/assets/e34b06e6-ec6f-43a2-953c-59f230dc10e8" />



MONGODB :


<img width="1280" height="800" alt="MongoDB" src="https://github.com/user-attachments/assets/20a65a09-2c76-4be8-a87a-14a14018ee94" />


VIDEO_URL ::  https://drive.google.com/file/d/1TIctegP_yFfrnh-KS0gR3Lb-2PT-Ut-_/view?usp=sharing

⭐ If you find this project useful, feel free to star the repository!
