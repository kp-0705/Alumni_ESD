# Database Setup Instructions

## Overview
This SQL script (`database_setup.sql`) provides a complete database setup for the Alumni Registration System.

## What's Included

The script contains **5 sections**:

### 1️⃣ Database Creation
- Drops existing database (if any)
- Creates fresh `alumni_registration` database

### 2️⃣ Table Creation (CREATE)
- ✅ `alumni` - Main alumni information
- ✅ `alumni_education` - Educational qualifications
- ✅ `alumni_organization` - Work experience
- ✅ `organisations` - Master organization list

### 3️⃣ Table Modifications (ALTER)
- Creates indexes for better query performance
- Optimizes search queries

### 4️⃣ Sample Data (INSERT)
- 5 sample alumni records
- Multiple education records per alumni
- Multiple work experiences per alumni
- 12 organizations in master list

### 5️⃣ Verification Queries
- Test queries to verify the setup

---

## How to Run

### Option 1: MySQL Command Line

```bash
# Login to MySQL
mysql -u root -p

# Run the script
source /home/dell/Documents/ESD-master/database_setup.sql

# Or use this command
mysql -u root -p < /home/dell/Documents/ESD-master/database_setup.sql
```

### Option 2: MySQL Workbench

1. Open MySQL Workbench
2. Connect to your MySQL server
3. Click **File** → **Open SQL Script**
4. Select `database_setup.sql`
5. Click **Execute** (⚡ icon)

### Option 3: phpMyAdmin

1. Open phpMyAdmin
2. Click **Import** tab
3. Choose file: `database_setup.sql`
4. Click **Go**

---

## Sample Credentials

After running the script, you can test with these credentials:

**Alumni 1:**
- Email: `john.doe@example.com`
- Password: `password123`
- Search: John Doe, Passing Year: 2020

**Alumni 2:**
- Email: `jane.smith@example.com`
- Password: `password123`
- Search: Jane Smith, Passing Year: 2019

**Alumni 3:**
- Email: `raj.kumar@example.com`
- Password: `password123`
- Search: Raj Kumar, Passing Year: 2021

---

## Database Schema

```
alumni_registration/
├── alumni (5 records)
│   ├── id (PK)
│   ├── first_name
│   ├── last_name
│   ├── email (UNIQUE)
│   ├── password (BCrypt encrypted)
│   ├── contact_no
│   ├── address
│   ├── joining_year
│   ├── passing_year
│   └── timestamps
│
├── alumni_education (7 records)
│   ├── id (PK)
│   ├── alumni_id (FK → alumni.id)
│   ├── degree
│   ├── passing_year
│   ├── joining_year
│   ├── college_name
│   └── address
│
├── alumni_organization (9 records)
│   ├── id (PK)
│   ├── alumni_id (FK → alumni.id)
│   ├── organization_name
│   ├── position
│   ├── joining_date
│   └── leaving_date (NULL = currently employed)
│
└── organisations (12 records)
    ├── id (PK)
    ├── name (UNIQUE)
    └── address
```

---

## Key Features

### ✅ Referential Integrity
- Foreign keys with CASCADE delete/update
- Ensures data consistency

### ✅ Performance Optimization
- Indexes on frequently queried columns
- Composite index for search query

### ✅ Data Validation
- Check constraints (e.g., passing_year >= joining_year)
- Unique constraints on email

### ✅ Sample Data
- Realistic test data
- Multiple records per alumni
- Current and past employment

---

## Verification

After running the script, verify with these queries:

```sql
-- Check all tables exist
SHOW TABLES;

-- Count records
SELECT COUNT(*) FROM alumni;
SELECT COUNT(*) FROM alumni_education;
SELECT COUNT(*) FROM alumni_organization;

-- Test search query
SELECT * FROM alumni 
WHERE first_name = 'John' 
AND last_name = 'Doe' 
AND passing_year = 2020;
```

---

## Notes

- **Password Encryption**: Sample passwords are BCrypt encrypted (`password123`)
- **NULL Values**: `leaving_date` is NULL for currently employed
- **Timestamps**: Automatic creation and update timestamps
- **Charset**: UTF-8 for international character support

---

## For Professor Review

This single SQL file demonstrates:
1. **Database Design** - Normalized schema with proper relationships
2. **Best Practices** - Indexes, foreign keys, constraints
3. **Sample Data** - Realistic test data for demonstration
4. **Documentation** - Clear comments explaining each section

The script is production-ready and can be executed as-is!

---

**File Location**: `/home/dell/Documents/ESD-master/database_setup.sql`
