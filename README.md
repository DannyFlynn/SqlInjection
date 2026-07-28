# SQL Injection Prevention & Secure Authentication Demo

## Overview

This project demonstrates the identification, exploitation, and remediation of a SQL injection vulnerability in a Next.js application.

The repository contains two versions:

- **Vulnerable Version** – An intentionally insecure implementation demonstrating how SQL injection can occur.
- **Fixed Version** – A secure implementation using parameterised queries, password hashing, and secure authentication practices.

The purpose of this project is to demonstrate an application security workflow from vulnerability discovery through to remediation.

---

## Features

### Vulnerable Version

- SQL Injection vulnerability
- Unsafe SQL string concatenation
- Demonstrates the impact of untrusted user input
- Shows how an attacker can manipulate database queries

### Fixed Version

- Parameterised SQL queries
- Password hashing using Node.js `crypto.scrypt()`
- Timing-safe password comparison
- Session-based authentication
- Secure coding practices

---

## Technologies Used

- Next.js
- JavaScript
- MySQL
- Node.js Crypto API
- Axios

---

## Project Structure

```
sql-injection-demo/
│
├── vulnerable-version/
│   ├── app/
│   ├── lib/
│   └── README.md
│
├── fixed-version/
│   ├── app/
│   ├── lib/
│   └── README.md
│
├── screenshots/
│
└── README.md
```

---

## Vulnerability

The vulnerable version builds SQL queries using string concatenation:

```javascript
const query = `SELECT username, password FROM users WHERE username = '${username}'`;
```

Because user input is inserted directly into the SQL statement, an attacker can manipulate the query logic.

Example payload:

```text
' OR 1=1 #
```

---

## Remediation

The fixed version replaces string concatenation with a parameterised query:

```javascript
const query = `
SELECT username, password
FROM users
WHERE username = ?
`;

const [rows] = await pool.query(query, [username]);
```

User input is treated as data instead of executable SQL, preventing SQL injection attacks.

---

## Authentication Improvements

The secure version also implements:

- Password hashing using `crypto.scrypt()`
- Salted password storage
- Timing-safe password comparison using `crypto.timingSafeEqual()`
- Session-based authentication
- Server-side authorisation

---

## Authentication Flow

```text
User Login
      │
      ▼
Parameterized SQL Query
      │
      ▼
Retrieve Stored Password Hash
      │
      ▼
Hash Entered Password (scrypt)
      │
      ▼
Timing Safe Comparison
      │
      ▼
Create Secure Session
      │
      ▼
Authorised Requests
```

---

## Security Testing Process

This project demonstrates the following application security process:

1. Identify the SQL injection vulnerability.
2. Exploit the vulnerability in a controlled environment.
3. Assess the impact of the attack.
4. Implement secure coding practices.
5. Verify that the vulnerability has been remediated.

---

## Learning Outcomes

This project demonstrates understanding of:

- SQL Injection
- Prepared Statements / Parameterised Queries
- Password Hashing
- Authentication
- Session Management
- Secure Backend Development
- Application Security Principles

---

## Disclaimer

This repository contains an intentionally vulnerable application for educational purposes only.

Do **not** deploy the vulnerable version in a production environment.
