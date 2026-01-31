# Vehicle Model

## Table Name
vehicles

## Description
Stores vehicle details created by owners.  
Vehicles can be assigned to drivers and used in trips.

---

## Columns

| Column Name | Data Type | Constraints |
|-----------|----------|------------|
| id | uuid | Primary Key, auto-generated |
| name | text | NOT NULL |
| registration_number | text | UNIQUE, NOT NULL |
| allowed_passengers | integer | NOT NULL |
| isAvailable | boolean | Default: true |
| driver_id | uuid | Nullable |
| rate_per_km | integer | NOT NULL |
| owner_id | uuid | NOT NULL |
| created_at | timestamp | Default: now() |

---

## Constraints
- registration_number must be unique
- Only owners can create vehicles

---

## Relationships
- owner_id → users.id (Owner → Vehicles)
- driver_id → users.id (Driver → Vehicle)
