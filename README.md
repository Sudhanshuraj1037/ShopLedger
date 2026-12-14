:::writing{variant="document" id="73192"}
# 🛍️ ShopLedger
### Smart Shop Management & Business Operations System

<p align="center">
  <strong>One platform. Complete control over your shop operations.</strong>
</p>

<p align="center">
  A modular shop management application designed to simplify inventory, pricing, order processing, invoicing, financial ledger management, and business reporting.
</p>

<p align="center">
  <a href="https://github.com/Sudhanshuraj1037/ShopLedger">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub Repository"/>
  </a>
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-Framework-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js"/>
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
</p>

---

## 📌 Overview

**ShopLedger** is a full-stack shop management system built to organize essential retail operations through a unified application.

Managing a shop involves more than recording sales. Inventory must remain accurate, prices and discounts must be calculated correctly, orders must be processed systematically, invoices must be generated, and financial transactions must remain traceable.

ShopLedger brings these operational workflows together using a modular backend architecture and a browser-based frontend.

The project focuses on structured business logic, reusable modules, RESTful API organization, and maintainable application architecture.

## ✨ Core Features

### 📦 Inventory Management
- Manage product inventory and stock-related operations.
- Organize inventory logic into dedicated modules.
- Support structured product and stock workflows.

### 💰 Pricing & Coupon Management
- Dedicated pricing calculation module.
- Coupon-related business logic.
- Centralized handling of pricing operations.

### 🛒 Order Management
- Dedicated order processing module.
- Customer-related operations.
- Organized order API routes.

### 🧾 Invoice Management
- Dedicated invoice generation and calculation logic.
- Structured invoice processing.
- Centralized financial calculation workflows.

### 📒 Ledger & Financial Operations
- Dedicated ledger management module.
- Organized financial transaction logic.
- Tax calculation functionality.

### 📊 Business Reporting
- Dedicated reporting module.
- Report-related API endpoints.
- Structured access to business information.

## 🏗️ System Architecture

ShopLedger follows a modular architecture that separates API routing, business logic, configuration, and frontend presentation.

```text
                 ┌──────────────────────┐
                 │    User Interface    │
                 │   HTML / CSS / JS    │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    Express Server    │
                 │      server.js       │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │      API Routes      │
                 │ Customers / Orders   │
                 │ Products / Reports   │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   Business Logic     │
                 │                      │
                 │ Inventory            │
                 │ Pricing & Coupons    │
                 │ Orders & Invoices    │
                 │ Ledger & Tax         │
                 │ Reports & Dates      │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   Data / Storage     │
                 │                      │
                 │    data/db.json      │
                 │    lib/store.js      │
                 └──────────────────────┘
```

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Programming Language | JavaScript |
| Frontend | HTML5, CSS3, JavaScript |
| Data Storage | JSON-based data file |
| API Architecture | REST-style routes |
| Testing | Node.js test suite |

## 📂 Project Structure

```text
ShopLedger/
│
├── config.js
├── server.js
├── package.json
├── AGENTS.md
├── report.md
│
├── data/
│   └── db.json
│
├── docs/
│   └── architecture.svg
│
├── lib/
│   ├── coupons.js
│   ├── dates.js
│   ├── inventory.js
│   ├── invoice.js
│   ├── ledger.js
│   ├── orders.js
│   ├── pricing.js
│   ├── reports.js
│   ├── store.js
│   └── tax.js
│
├── routes/
│   ├── customers.js
│   ├── orders.js
│   ├── products.js
│   └── reports.js
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── index.html
│
└── test/
    └── invoice.test.js
```

## ⚙️ Getting Started

Follow these steps to run ShopLedger locally.

### 1. Clone the repository

```bash
git clone https://github.com/Sudhanshuraj1037/ShopLedger.git
```

### 2. Navigate to the project directory

```bash
cd ShopLedger
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the application

Review `config.js` and configure the application settings if required.

### 5. Start the application

Check the available scripts in `package.json` and run the appropriate start command.

For example:

```bash
npm start
```

### 6. Open the application

Open the local URL configured by the Express server in your browser.

## 🧪 Testing

ShopLedger includes a dedicated test directory for validating application functionality.

Run the test suite using:

```bash
node --test
```

## 🧠 Engineering Highlights

The project demonstrates several important software engineering concepts:

- **Modular Architecture:** Business responsibilities are separated into dedicated modules.
- **Separation of Concerns:** API routes and business logic are organized independently.
- **Reusable Business Logic:** Pricing, tax, invoicing, and inventory operations have dedicated modules.
- **Backend API Design:** Separate route modules organize customer, product, order, and reporting operations.
- **Testing:** Dedicated test coverage for invoice-related functionality.
- **Maintainability:** A structured directory layout supports easier debugging and future development.

## 🚀 Future Scope

Potential areas for further development include:

- Role-based authentication and authorization.
- Advanced sales analytics and interactive dashboards.
- Automated low-stock notifications.
- Exportable financial and inventory reports.
- Database migration to PostgreSQL or MySQL.
- Automated testing and CI/CD integration.

## 👨‍💻 Developer

**Sudhanshu Raj**

B.Tech Computer Science & Engineering | AI & Machine Learning

- GitHub: [@Sudhanshuraj1037](https://github.com/Sudhanshuraj1037)
- Portfolio: [Visit Portfolio](https://sudhanshuraj1037.netlify.app/)

---

<p align="center">
  <strong>ShopLedger — Bringing structure, clarity, and efficiency to shop management.</strong>
</p>

<p align="center">
  ⭐ If you find this project interesting, consider giving it a star!
</p>
:::
