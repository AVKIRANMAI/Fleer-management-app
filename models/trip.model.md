# Trip Model

## Table Name
trips

## Description
Stores trip details created by customers using vehicles.

---

## Columns

| Column Name | Data Type | Constraints |
|-----------|----------|------------|
| id | uuid | Primary Key, auto-generated |
| customer_id | uuid | NOT NULL |
| vehicle_id | uuid | NOT NULL |
| start_date | date | NOT NULL |
| end_date | date | Nullable |
| location | text | NOT NULL |
| distance_km | integer | NOT NULL |
| passengers | integer | NOT NULL |
| tripCost | integer | Calculated at trip end |
| isCompleted | boolean | Default: false |
| created_at | timestamp | Default: now() |

---

## Constraints
- Vehicle must be available to create a trip
- Passengers must not exceed allowed_passengers

---

## Relationships
- customer_id → users.id (Customer → Trips)
- vehicle_id → vehicles.id (Vehicle → Trips)
