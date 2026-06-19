# Student Enrollment Form using JsonPowerDB

A premium, modern, and responsive Student Enrollment Form developed as a micro project for the Login2Explore JsonPowerDB (JPDB) course. This form integrates with JsonPowerDB to insert, fetch, and update student records in real time using a clean glassmorphism UI.

## Table of Contents
- [Description](#description)
- [Key Features & Scope of Functionalities](#key-features--scope-of-functionalities)
- [Benefits of Using JsonPowerDB](#benefits-of-using-jsonpowerdb)
- [Database Configuration](#database-configuration)
- [Examples of Use & Form States](#examples-of-use--form-states)
- [Project Status](#project-status)
- [Release History](#release-history)
- [Sources & References](#sources--references)

---

## Description
This project is a web-based **Student Enrollment Form** built using HTML5, Vanilla CSS, and JavaScript (with jQuery). It connects to **JsonPowerDB (JPDB)** to manage student data. The application offers a user-friendly interface to perform CRUD operations on student records dynamically.

It implements robust input validation, real-time database lookups, and state-driven form fields to prevent duplicate entries while allowing updates to existing records.

---

## Key Features & Scope of Functionalities
* **Roll No Verification:** Checks if the student roll number already exists in the database as soon as focus is shifted from the field.
* **Smart Fields & Buttons State:**
  * **Initial State:** Only `Roll No` is enabled and focused. Other inputs and all buttons are disabled.
  * **New Record (Roll No does not exist):** Enables remaining fields. Save and Reset buttons become active. The user can insert a new record.
  * **Existing Record (Roll No exists):** Populates fields with student data, disables `Roll No` field, and enables the Update and Reset buttons. The user can update existing data.
* **Input Validation:** Prevents form submission if any field is left empty.
* **Modern Premium Styling:** Glassmorphic layout container with active-scale transition effects and radial gradient mesh background.

---

## Benefits of Using JsonPowerDB
[JsonPowerDB](https://login2explore.com/jpdb/) is a real-time, high-performance, schema-free, serverless database. Key advantages include:
1. **Developer Friendly:** Simple REST APIs using JSON payload requests make development fast and eliminate complex database mapping layers.
2. **Serverless Architecture:** Reduces operational overhead with zero configuration needed for server deployment.
3. **High Performance:** Extremely fast response times for reading and writing data due to memory-centric design.
4. **Schema-Free:** Supports structural flexibility, allowing objects of different properties to be stored in the same relation.
5. **Built-in Security:** Integrated security tokens prevent unauthorized database access directly from client-side scripts.

---

## Database Configuration
The form is configured to connect to the following database schema in JsonPowerDB:
* **Database Name:** `SCHOOL-DB`
* **Relation Name:** `STUDENT-TABLE`
* **Primary Key:** `Roll-No`
* **Fields Stored:**
  * `Roll-No` (String/Key)
  * `Full-Name` (String)
  * `Class` (String)
  * `Birth-Date` (Date)
  * `Address` (String)
  * `Enrollment-Date` (Date)

---

## Examples of Use & Form States

### 1. New Record Insertion (Case 1)
1. Enter a new `Roll No` and press `Tab`.
2. The form fields unlock and the cursor automatically focuses on the `Full Name` field.
3. Enter the student's name, class, birth date, address, and enrollment date.
4. Click **Save** to insert the record into `SCHOOL-DB`. The form resets.

### 2. Updating an Existing Record (Case 2)
1. Enter an existing `Roll No` and press `Tab`.
2. The database fetches the student records, populates all fields, locks the `Roll No` input, and activates the **Update** button.
3. Edit the fields as needed (e.g. update `Class` or `Address`).
4. Click **Update** to save the changes in JPDB. The form resets.

### 3. Resetting the Form
* Click the **Reset** button at any time to clear the inputs and return the form to its initial locked state.

---

## Project Status
**Completed** - End-to-end functionality is fully verified, styled, and validated against the JsonPowerDB API endpoints.

---

## Release History
* **v1.0.0** (2026-06-19): Initial release of the functional Student Enrollment Form utilizing `/api/irl` for lookups, `/api/iml` for insertions and updates, and fully integrated with a premium dark glassmorphic CSS styling sheet.

---

## Sources & References
* [Login2Explore Official Site](https://login2explore.com/)
* [JsonPowerDB Documentation](https://login2explore.com/jpdb/resources/js/0.0.3/jpdb-commons.js)
