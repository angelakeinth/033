# Database ERD (Entity Relationship Diagram)

## Barangay Blotter Management System

### Entities and Relationships

```
┌─────────────────┐
│     USERS       │
├─────────────────┤
│ id (PK)         │
│ username        │
│ email           │
│ password        │
│ first_name      │
│ last_name       │
│ role            │
│ created_at      │
│ updated_at      │
└────────┬────────┘
         │
         │ 1:N
         │
         │ creates
         │
         ▼
┌─────────────────┐
│     CASES       │
├─────────────────┤
│ id (PK)         │
│ case_number     │
│ complainant_*   │
│ accused_*       │
│ incident_*      │
│ evidence        │
│ status          │
│ created_by (FK) │──┐
│ created_at      │  │
│ updated_at      │  │
└─────────────────┘  │
                     │
                     │ N:1
                     │
         ┌───────────┘
         │
         │
         │ 1:N
         │
         ▼
┌─────────────────┐
│ NOTIFICATIONS   │
├─────────────────┤
│ id (PK)         │
│ user_id (FK)    │──┐
│ type            │  │
│ title           │  │
│ message         │  │
│ related_id      │  │
│ is_read         │  │
│ created_at      │  │
└─────────────────┘  │
                     │
                     │ N:1
                     │
                     │
         ┌───────────┘
         │
         │
         ▼
┌─────────────────┐
│     USERS       │
└─────────────────┘
```

## Table Descriptions

### users
Stores user account information and authentication data.

**Primary Key**: `id`
**Unique Constraints**: `username`, `email`
**Relationships**:
- One-to-Many with `cases` (via `created_by`)
- One-to-Many with `notifications` (via `user_id`)

### cases
Stores blotter case information.

**Primary Key**: `id`
**Unique Constraints**: `case_number`
**Foreign Keys**:
- `created_by` → `users.id`
**Relationships**:
- Many-to-One with `users` (creator)
- Referenced by `notifications` (via `related_id`)

### notifications
Stores in-app notifications for users.

**Primary Key**: `id`
**Foreign Keys**:
- `user_id` → `users.id`
**Relationships**:
- Many-to-One with `users` (recipient)
- References `cases` (via `related_id` when type is case-related)

## Indexes

- `idx_case_status` on `cases.status`
- `idx_case_number` on `cases.case_number`
- `idx_case_created_at` on `cases.created_at`
- `idx_notification_user` on `notifications.user_id`
- `idx_notification_read` on `notifications.is_read`
- `idx_notification_created_at` on `notifications.created_at`

## Data Types

- **id**: INT (Primary Key, Auto Increment)
- **username, email**: VARCHAR (with unique constraints)
- **password**: VARCHAR(255) (bcrypt hashed)
- **names**: VARCHAR(100-200)
- **addresses, descriptions**: TEXT
- **dates**: DATE or TIMESTAMP
- **status**: ENUM('Pending', 'Open', 'Closed')
- **role**: ENUM('Admin', 'Staff', 'Viewer')
- **is_read**: BOOLEAN (TINYINT(1))

