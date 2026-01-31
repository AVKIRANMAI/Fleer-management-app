# User Model

## Table Name
users

## Description
Stores all users of the Fleet Management System.  
Each user has exactly one role: customer, owner, or driver.

---

## Columns

| Column Name | Data Type | Constraints |
|-----------|----------|------------|
| id | uuid | Primary Key, auto-generated |
| name | text | NOT NULL |
| email | text | UNIQUE, NOT NULL |
| password | text | NOT NULL |
| role | text | customer / owner / driver |
| created_at | timestamp | Default: now() |

---

## Constraints
- Email must be unique
- Role must be one of: customer, owner, driver

---

## Relationships
- One user (owner) can own multiple vehicles
- One user (customer) can create multiple trips
- One user (driver) can be assigned to a vehicle
