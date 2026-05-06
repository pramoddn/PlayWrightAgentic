# OrangeHRM Test Plan

**Application**: OrangeHRM v5.8 (Open Source Demo)
**URL**: https://opensource-demo.orangehrmlive.com/
**Test Environment**: Pre-Production
**Date**: April 18, 2026

---

## Table of Contents
1. [Executive Summary](#executive-summary)
2. [Test Objectives](#test-objectives)
3. [Scope](#scope)
4. [Test Strategy](#test-strategy)
5. [Test Scenarios by Module](#test-scenarios-by-module)
6. [Assumptions](#assumptions)

---

## Executive Summary

OrangeHRM is a comprehensive Human Resource Management system that provides functionality for managing employees, leaves, recruitment, performance, and various HR-related operations. This test plan outlines comprehensive functional test scenarios covering all major modules and features of the application.

---

## Test Objectives

1. Validate authentication and user access controls
2. Verify core HR functions (Employee Management, Leave Management, Recruitment)
3. Test data management operations (Create, Read, Update, Delete)
4. Validate business logic and calculations
5. Ensure data integrity and consistency
6. Verify reporting capabilities
7. Test user interface responsiveness and accessibility
8. Validate error handling and edge cases

---

## Scope

### In Scope
- Login/Authentication functionality
- Admin Module (User Management, Organization, Jobs, Qualifications)
- PIM Module (Personnel Information Management, Employee Directory)
- Leave Module (Leave Requests, Leave Approvals, Leave Entitlements)
- Time Module (Timesheets, Attendance)
- Recruitment Module (Job Postings, Candidates, Interviews)
- Performance Module (Performance Reviews)
- Dashboard functionality
- Buzz (Social Feed)
- Directory
- Maintenance Module
- Claims Module
- User Profile Management
- Search and Filter Operations
- Data Export/Import functionality (if available)

### Out of Scope
- Third-party integrations (unless critical)
- Performance/Load testing
- Security penetration testing
- Mobile application testing
- Browser compatibility testing (scope can be defined separately)

---

## Test Strategy

### Testing Approach
- **Black Box Testing**: Testing based on functional requirements without knowledge of internal code
- **BDD (Behavior-Driven Development)**: Using Cucumber/Gherkin syntax for test scenarios
- **Risk-Based Testing**: Prioritizing critical business functions and high-impact areas
- **Data-Driven Testing**: Using multiple test data sets for comprehensive coverage

### Testing Levels
1. **Unit Testing**: Individual component validation
2. **Integration Testing**: Module interaction testing
3. **System Testing**: End-to-end workflow testing
4. **Regression Testing**: Existing functionality remains intact
5. **Smoke Testing**: Basic functionality quick checks

### Test Execution
- **Manual Testing**: Initial exploratory and detailed test execution
- **Automation**: Critical paths and repetitive scenarios
- **Framework**: Playwright + Cucumber.js with TypeScript

---

## Test Scenarios by Module

### 1. AUTHENTICATION & LOGIN

#### 1.1 Successful Login
**Title**: Admin successfully logs in with valid credentials

**Assumptions**:
- User is on the OrangeHRM login page
- Valid admin credentials are available (Username: Admin, Password: admin123)

**Steps**:
1. Navigate to OrangeHRM login URL
2. Enter username "Admin" in the Username field
3. Enter password "admin123" in the Password field
4. Click the Login button
5. Wait for the dashboard to load

**Expected Outcomes**:
- User is redirected to the Dashboard page
- Dashboard displays welcome message with user name "akash BrownAH"
- User profile icon is visible in top navigation
- All main menu items are accessible
- Time at Work widget is displayed
- My Actions widget shows pending actions
- Quick Launch buttons are available
- Session is established (user remains logged in)

**Success Criteria**:
- Login successful without errors
- Dashboard loads within 3 seconds
- All widgets display correctly
- Navigation menu is fully accessible

---

#### 1.2 Invalid Username
**Title**: Login fails with invalid username

**Assumptions**:
- User is on the OrangeHRM login page

**Steps**:
1. Navigate to OrangeHRM login URL
2. Enter username "InvalidUser" in the Username field
3. Enter password "admin123" in the Password field
4. Click the Login button
5. Observe the error message

**Expected Outcomes**:
- Login fails
- Error message is displayed: "Invalid credentials"
- User remains on login page
- Username and password fields are cleared or retain user input
- No dashboard access is granted

**Success Criteria**:
- Appropriate error message displayed
- User cannot access dashboard
- Page remains secure

---

#### 1.3 Invalid Password
**Title**: Login fails with incorrect password

**Assumptions**:
- User is on the OrangeHRM login page

**Steps**:
1. Navigate to OrangeHRM login URL
2. Enter username "Admin" in the Username field
3. Enter password "wrongpassword" in the Password field
4. Click the Login button
5. Observe the error message

**Expected Outcomes**:
- Login fails
- Error message is displayed
- User remains on login page
- Dashboard is not accessible

**Success Criteria**:
- Error message is clear and informative
- Failed login does not compromise security
- User can retry login

---

#### 1.4 Empty Credentials
**Title**: Login validation for missing required fields

**Assumptions**:
- User is on the OrangeHRM login page

**Steps**:
1. Navigate to OrangeHRM login URL
2. Leave Username field empty
3. Leave Password field empty
4. Click the Login button

**Expected Outcomes**:
- Form validation triggers
- Error message indicates required fields: "Username is required", "Password is required"
- Form is not submitted
- User remains on login page

**Success Criteria**:
- Client-side validation works correctly
- User is prompted to fill required fields

---

#### 1.5 Forgot Password Link
**Title**: Forgot password functionality is accessible

**Assumptions**:
- User is on the OrangeHRM login page

**Steps**:
1. Navigate to OrangeHRM login URL
2. Locate "Forgot your password?" link
3. Click on the link
4. Verify password reset page opens

**Expected Outcomes**:
- Forgot password page loads
- User can enter username or email
- Password reset process is initiated
- Email with reset link is sent (in real environment)

**Success Criteria**:
- Link is functional
- Password reset page is accessible
- Reset process is user-friendly

---

### 2. DASHBOARD MODULE

#### 2.1 Dashboard Loading
**Title**: Dashboard displays all widgets upon successful login

**Assumptions**:
- User is logged in successfully
- User has access to dashboard

**Steps**:
1. Log in successfully
2. Navigate to Dashboard from main menu
3. Wait for all widgets to load
4. Verify all sections are displayed

**Expected Outcomes**:
- Dashboard page loads completely
- Following sections are visible:
  - Time at Work (with punch in/out status)
  - My Actions (Pending Self Review, Candidate to Interview)
  - Quick Launch (6 quick action buttons)
  - Buzz Latest Posts (social feed)
  - Employees on Leave Today
  - Employee Distribution by Sub Unit (chart)
  - Employee Distribution by Location (chart)
- All data is current and relevant
- Charts render correctly

**Success Criteria**:
- All widgets load within expected time
- No broken elements or missing data
- Charts are interactive
- Responsive design works

---

#### 2.2 Time at Work Widget
**Title**: Time at Work widget displays accurate punch status

**Assumptions**:
- User is logged in
- User is on Dashboard

**Steps**:
1. View Time at Work widget
2. Check current punch status
3. Verify time calculations
4. Check "This Week" hours summary

**Expected Outcomes**:
- Current punch status is displayed (Punched In/Out)
- Timestamp of last punch action is shown
- Daily worked hours are calculated correctly
- Weekly hours are accumulated properly
- "Punch In" button is available when punched out
- "Punch Out" button is available when punched in

**Success Criteria**:
- Status is accurate
- Time calculations are correct
- Widget is responsive to punch actions

---

#### 2.3 My Actions Widget
**Title**: My Actions widget displays pending user actions

**Assumptions**:
- User is logged in with pending actions
- User is on Dashboard

**Steps**:
1. View My Actions widget
2. Identify pending self reviews
3. Identify candidate interviews
4. Click on action items

**Expected Outcomes**:
- Pending Self Reviews are listed with count
- Pending Candidate Interviews are listed with count
- Click on action item navigates to detailed view
- Action items are actionable from dashboard

**Success Criteria**:
- All pending actions are visible
- Action counts are accurate
- Navigation works correctly

---

#### 2.4 Quick Launch Buttons
**Title**: Quick Launch buttons provide shortcuts to common tasks

**Assumptions**:
- User is logged in
- User is on Dashboard

**Steps**:
1. View Quick Launch section
2. Verify all 6 buttons are displayed:
   - Assign Leave
   - Leave List
   - Timesheets
   - Apply Leave
   - My Leave
   - My Timesheet
3. Click each button
4. Verify navigation to correct page

**Expected Outcomes**:
- All 6 quick launch buttons are visible
- Each button is functional
- Clicking "Assign Leave" navigates to Leave Assignment page
- Clicking "Leave List" navigates to Leaves list
- Clicking "Timesheets" navigates to Timesheets
- Clicking "Apply Leave" navigates to Apply Leave form
- Clicking "My Leave" navigates to user's leaves
- Clicking "My Timesheet" navigates to user's timesheet

**Success Criteria**:
- All navigation links work correctly
- Pages load as expected after clicking buttons

---

#### 2.5 Buzz Feed
**Title**: Buzz feed displays social posts from team members

**Assumptions**:
- User is logged in
- Buzz posts exist in the system

**Steps**:
1. View Buzz Latest Posts section
2. Observe displayed posts
3. Verify post information (author, timestamp, content)
4. Check for images/attachments if present
5. Scroll through posts

**Expected Outcomes**:
- Multiple posts are displayed (minimum 4)
- Each post shows:
  - Author name and profile picture
  - Post timestamp
  - Post content (text and/or images)
  - Post is readable and properly formatted
- Posts are displayed in reverse chronological order (newest first)
- Images load correctly
- Text is readable and properly formatted

**Success Criteria**:
- Feed displays correctly
- All post elements are visible
- Content is properly rendered

---

#### 2.6 Employees on Leave
**Title**: Employees on Leave widget shows current leave information

**Assumptions**:
- User is logged in
- User has access to employee list

**Steps**:
1. View "Employees on Leave Today" widget
2. Check displayed employees
3. Verify information accuracy

**Expected Outcomes**:
- Widget displays employees who are on leave today
- If no employees on leave: "No Employees are on Leave Today" message displays
- If employees on leave: shows employee names and leave dates
- Information is current

**Success Criteria**:
- Widget displays correct information
- No data discrepancies
- Widget handles both scenarios (with/without leave employees)

---

#### 2.7 Employee Distribution Charts
**Title**: Employee distribution charts display organizational structure

**Assumptions**:
- User is logged in
- Employee data exists in system

**Steps**:
1. View "Employee Distribution by Sub Unit" chart
2. View "Employee Distribution by Location" chart
3. Interact with chart elements

**Expected Outcomes**:
- Both charts render correctly
- "Employee Distribution by Sub Unit" shows:
  - Engineering
  - Human Resources
  - Administration
  - Client Services
  - Unassigned
- "Employee Distribution by Location" shows:
  - Texas R&D
  - New York Sales Office
  - Unassigned
- Charts are interactive (clickable, hoverable)
- Charts display accurate data

**Success Criteria**:
- Charts render without errors
- All departments/locations are shown
- Charts are responsive
- Data is accurate

---

### 3. ADMIN MODULE

#### 3.1 System Users List
**Title**: View and manage system users

**Assumptions**:
- User is logged in with admin role
- User has access to Admin module

**Steps**:
1. Navigate to Admin menu
2. Click on "User Management" tab
3. View System Users page
4. Verify all users are listed
5. Check search functionality

**Expected Outcomes**:
- System Users page loads
- Table displays all system users with columns:
  - Checkbox (for bulk actions)
  - Username
  - User Role
  - Employee Name
  - Status
  - Actions
- Admin user "Admin" is listed
- Employee system users are listed (e.g., emp_33567258 - Sandra Davis)
- Sorting is possible on columns (Username, User Role, Employee Name, Status)
- Pagination works if users exceed page limit
- Search filters work:
  - Search by Username
  - Filter by User Role
  - Search by Employee Name
  - Filter by Status

**Success Criteria**:
- All users are listed accurately
- Filters and search work correctly
- Table is sortable
- User data is displayed correctly

---

#### 3.2 Add New System User
**Title**: Create a new system user account

**Assumptions**:
- User is logged in with admin role
- User is on System Users page

**Steps**:
1. Click "Add" button
2. Fill in the Add User form:
   - Employee Name: Select an employee from dropdown
   - Username: Enter unique username
   - Password: Enter a password
   - Confirm Password: Re-enter password
   - Status: Select "Enabled" or "Disabled"
   - User Role: Select role (Admin, ESS, Supervisor, etc.)
3. Click "Save" button

**Expected Outcomes**:
- Add User form opens
- All required fields are marked
- Employee Name dropdown shows available employees
- Password validation enforces strong password (if applicable)
- Confirm Password matches validation
- Status dropdown shows "Enabled" and "Disabled" options
- User Role dropdown shows all available roles
- User is successfully created
- Success message is displayed
- New user appears in the users list
- User can log in with new credentials

**Success Criteria**:
- User creation succeeds
- Validation works correctly
- New user can login
- User appears in list

---

#### 3.3 Edit System User
**Title**: Modify existing system user details

**Assumptions**:
- User is logged in with admin role
- At least one system user exists
- User is on System Users page

**Steps**:
1. Locate a user in the list
2. Click the Edit (pencil) icon in Actions column
3. Modify user details:
   - Change Username
   - Change Password
   - Change Status (Enable/Disable)
   - Change User Role
4. Click "Save" button

**Expected Outcomes**:
- Edit User form opens with existing data pre-filled
- All fields are editable
- Changes are applied successfully
- Success message is displayed
- Updated data appears in the users list
- User with changed credentials can login (if applicable)
- User with disabled status cannot login
- User role changes take effect immediately

**Success Criteria**:
- Edits are saved correctly
- Changes take effect immediately
- User restrictions are enforced

---

#### 3.4 Delete System User
**Title**: Remove a system user account

**Assumptions**:
- User is logged in with admin role
- Multiple system users exist
- User is on System Users page

**Steps**:
1. Select a user checkbox (avoid deleting current admin user)
2. Click "Delete" or bulk delete option
3. Confirm deletion in dialog box
4. Verify user is removed

**Expected Outcomes**:
- Delete confirmation dialog appears
- User can confirm or cancel deletion
- Upon confirmation, user is removed from system
- Success message is displayed
- Deleted user no longer appears in users list
- Deleted user cannot login

**Success Criteria**:
- User is successfully deleted
- Deleted user cannot login
- User is removed from all related records

---

#### 3.5 Admin Module - Job Section
**Title**: Manage job titles and job categories

**Assumptions**:
- User is logged in with admin role
- User is on Admin module

**Steps**:
1. Click on "Job" tab in Admin module
2. View existing jobs
3. Add new job title
4. Edit job title
5. Delete job title

**Expected Outcomes**:
- Job list page displays
- Table shows all job titles with:
  - Job Title
  - Description
  - Specification (if any)
  - Status
- Can add new job title with:
  - Job Title (required)
  - Description (optional)
  - Job Specification file (optional)
- Can edit existing jobs
- Can delete jobs
- Jobs are linked to employees
- Validation prevents duplicate job titles

**Success Criteria**:
- Job management works correctly
- CRUD operations are functional
- Validation prevents errors

---

#### 3.6 Admin Module - Organization
**Title**: Manage organizational structure

**Assumptions**:
- User is logged in with admin role
- User is on Admin module

**Steps**:
1. Click on "Organization" tab
2. View organization structure
3. Add new organization unit
4. Edit organization details

**Expected Outcomes**:
- Organization page displays company structure
- Shows:
  - Company Name
  - Departments/Sub Units (Engineering, Human Resources, Administration, Client Services)
  - Locations (Texas R&D, New York Sales Office)
- Can add new departments
- Can add new locations
- Can edit existing departments/locations
- Organizational hierarchy is displayed
- Employees are assigned to departments/locations

**Success Criteria**:
- Organization structure is clear
- Modifications work correctly
- Employee assignments are maintained

---

#### 3.7 Admin Module - Qualifications
**Title**: Manage skill and education qualifications

**Assumptions**:
- User is logged in with admin role
- User is on Admin module

**Steps**:
1. Click on "Qualifications" tab
2. View Skills
3. View Education
4. View Languages
5. Add new qualification

**Expected Outcomes**:
- Qualifications page shows three sections:
  - Skills (e.g., programming languages, communication skills)
  - Education (e.g., Bachelor's Degree, Master's Degree)
  - Languages (e.g., English, Spanish, French)
- Each section allows:
  - View all qualifications
  - Add new qualification
  - Edit existing qualification
  - Delete qualification
- Qualifications are linked to employee profiles

**Success Criteria**:
- Qualification management works correctly
- Qualifications can be assigned to employees

---

### 4. PIM MODULE (Personnel Information Management)

#### 4.1 Employee List
**Title**: View all employees in the system

**Assumptions**:
- User is logged in
- Multiple employees exist in system

**Steps**:
1. Navigate to PIM module
2. View Employee List page
3. Verify employee records display
4. Test search and filter functionality

**Expected Outcomes**:
- Employee List page displays table with columns:
  - Checkbox (for bulk actions)
  - Employee ID
  - First Name / Last Name (or Full Name)
  - Job Title
  - Department
  - Employment Status
  - Actions
- Multiple employees are listed (at least 10+)
- List is paginated if exceeding page limit
- Search filters available:
  - Employee ID
  - Employee Name
  - Job Title
  - Department
  - Employment Status
- Sorting available on all columns
- Edit and View icons in Actions column
- Add Employee button is available

**Success Criteria**:
- All employees are listed
- Search and filters work correctly
- Pagination functions properly
- Data is displayed accurately

---

#### 4.2 Add New Employee
**Title**: Create a new employee record

**Assumptions**:
- User is logged in with appropriate role
- User is on Employee List page

**Steps**:
1. Click "Add Employee" button
2. Fill Personal Details section:
   - First Name
   - Middle Name (optional)
   - Last Name
   - Employee ID
   - Date of Birth (optional)
   - Gender (optional)
   - Nationality (optional)
   - Marital Status (optional)
3. Fill Job Details section:
   - Job Title
   - Department
   - Employment Status
   - Job Specification
   - Hire Date
   - Contract Start Date (optional)
   - Contract End Date (optional)
4. Fill Salary Details (if applicable)
5. Upload Photo (optional)
6. Click "Save" button

**Expected Outcomes**:
- Add Employee form opens with multiple sections
- Personal Details section:
  - First Name and Last Name are required
  - Employee ID is auto-generated or can be manually entered
  - Date of Birth can be selected from date picker
  - Gender has options: Male, Female, Not Specified
  - Nationality shows country dropdown
  - Marital Status has options: Single, Married, Divorced, Widowed
- Job Details section:
  - Job Title is required and links to jobs
  - Department is required
  - Employment Status shows options: Full-Time, Part-Time, Contract, Temporary
  - Hire Date is required
- Photo upload section accepts image files
- Employee is successfully created
- Success message is displayed
- New employee appears in Employee List
- Employee ID is unique

**Success Criteria**:
- Employee creation succeeds
- All validations work correctly
- Required fields are enforced
- New employee is visible in list

---

#### 4.3 View Employee Details
**Title**: View complete employee information

**Assumptions**:
- User is logged in
- At least one employee exists

**Steps**:
1. Navigate to Employee List
2. Click on an employee name or View icon
3. View employee profile page

**Expected Outcomes**:
- Employee profile page displays all information:
  - Personal Information (Name, DOB, Nationality, Gender, etc.)
  - Job Information (Title, Department, Status, Hire Date)
  - Contact Information (Email, Phone, Address)
  - Salary Information (if user has access)
  - Emergency Contacts
  - Dependents
  - Education (if any)
  - Work Experience
  - Skills
  - Languages
  - Custom Fields
- Tabs or sections organize information logically
- Edit buttons are available for each section
- Photo is displayed
- Employee ID is clearly shown
- Status is clearly indicated

**Success Criteria**:
- All information displays correctly
- Navigation between sections works
- Edit functionality is accessible

---

#### 4.4 Edit Employee Information
**Title**: Modify employee details

**Assumptions**:
- User is logged in with edit permissions
- Employee record exists

**Steps**:
1. Open an employee profile
2. Click Edit button
3. Modify one or more fields:
   - Personal details (name, DOB, etc.)
   - Job details (title, department, etc.)
   - Contact information
4. Click "Save" button

**Expected Outcomes**:
- Fields become editable
- Modified data is saved successfully
- Success message is displayed
- Changes are immediately reflected in employee record
- Validation prevents invalid data (e.g., future hire dates)
- Audit trail captures changes (if applicable)

**Success Criteria**:
- Edits are saved correctly
- Validation prevents invalid data
- Changes are visible immediately

---

#### 4.5 Add Employee Contact Information
**Title**: Maintain employee contact details

**Assumptions**:
- User is logged in
- Employee record is open

**Steps**:
1. Navigate to Contact Information section
2. Fill in:
   - Email (Work)
   - Email (Personal)
   - Phone (Work)
   - Phone (Personal)
   - Address details (Street, City, State, Postal Code, Country)
3. Click "Save"

**Expected Outcomes**:
- Contact form opens
- Email fields accept valid email addresses
- Phone fields accept valid phone formats
- Address has fields for:
  - Street 1
  - Street 2
  - City
  - State/Province
  - Postal Code
  - Country
- Contact information is saved
- Contact details are displayed on employee profile

**Success Criteria**:
- Contact information is saved and retrieved correctly
- Email validation works
- Contact info is accessible

---

#### 4.6 Add Emergency Contacts
**Title**: Maintain emergency contact information

**Assumptions**:
- User is logged in
- Employee record is open

**Steps**:
1. Navigate to Emergency Contacts section
2. Click "Add" button
3. Fill in:
   - Name
   - Relationship
   - Phone Number
   - Home Telephone (optional)
4. Click "Save"

**Expected Outcomes**:
- Emergency Contact form opens
- Fields are available for multiple contacts
- Name is required
- Relationship dropdown shows options (Spouse, Child, Parent, Sibling, Other)
- Phone fields validate phone format
- Multiple emergency contacts can be added
- Emergency contacts are displayed in employee profile

**Success Criteria**:
- Multiple emergency contacts can be saved
- Information persists
- Contacts are easily accessible

---

#### 4.7 Add Employee Dependents
**Title**: Record employee dependent information

**Assumptions**:
- User is logged in
- Employee record is open

**Steps**:
1. Navigate to Dependents section
2. Click "Add" button
3. Fill in:
   - Name
   - Relationship
   - Date of Birth
4. Click "Save"

**Expected Outcomes**:
- Dependent form opens
- Name is required
- Relationship dropdown shows: Spouse, Child, Parent, Sibling, Other
- Date of Birth can be selected from calendar
- Multiple dependents can be added
- Dependents are listed in employee profile

**Success Criteria**:
- Multiple dependents can be recorded
- Information is stored and retrieved correctly

---

#### 4.8 My Info Section
**Title**: Logged-in user views and updates their own profile

**Assumptions**:
- User is logged in
- User is on "My Info" section

**Steps**:
1. Navigate to "My Info" from main menu
2. View personal profile information
3. Update personal details
4. Update contact information
5. View my dependents

**Expected Outcomes**:
- My Info page displays logged-in user's profile
- User can view:
  - Personal Information
  - Contact Information
  - Dependents
  - Emergency Contacts
  - Education
  - Work Experience
  - Skills
  - Languages
- User can edit their own information (with restrictions)
- Changes are saved successfully
- User cannot edit certain fields (ID, hire date, etc.)
- Changes are immediately visible

**Success Criteria**:
- User can view their profile
- User can update permitted fields
- Restrictions are enforced
- Changes persist

---

### 5. LEAVE MODULE

#### 5.1 Leave Types
**Title**: View available leave types in the system

**Assumptions**:
- User is logged in
- Leave types are configured in system

**Steps**:
1. Navigate to Leave module
2. Check available leave types
3. Verify entitlements and rules

**Expected Outcomes**:
- System displays various leave types:
  - Annual Leave
  - Casual Leave
  - Medical Leave
  - Maternity Leave
  - Unpaid Leave
  - Compensatory Off (if applicable)
- Each leave type shows:
  - Leave Type Name
  - Default Entitlement
  - Rules/Notes
- Leave types are associated with employees

**Success Criteria**:
- All leave types are visible
- Leave entitlements are accurate

---

#### 5.2 Leave Requests - Apply Leave
**Title**: Employee applies for leave

**Assumptions**:
- User is logged in as an employee
- User has leave entitlement
- Today is a working day

**Steps**:
1. Navigate to Leave module
2. Click "Apply Leave" or go to Leave Requests
3. Fill Apply Leave form:
   - Leave Type: Select from dropdown
   - From Date: Select start date
   - To Date: Select end date
   - Half Day (if applicable): Check if leaving half day
   - Comment: Add optional comment
4. Click "Apply" button

**Expected Outcomes**:
- Apply Leave form opens
- Leave Type dropdown shows available leave types
- Date pickers are functional
- System calculates number of days automatically
- If half day selected, shows option to select AM/PM
- Comment field is optional
- System validates:
  - From Date is not in the past
  - To Date is not before From Date
  - User has sufficient leave balance
  - Dates are working days (excludes weekends/holidays)
- Leave request is submitted successfully
- Success message is displayed
- Request appears in Leave Requests list with "Pending" status
- Notification/Email is sent to manager for approval

**Success Criteria**:
- Leave application succeeds with valid data
- Validation prevents invalid dates/insufficient balance
- Request status is "Pending Approval"
- Manager is notified

---

#### 5.3 Leave Requests - List
**Title**: View all leave requests (applied and approved)

**Assumptions**:
- User is logged in
- Leave requests exist in system

**Steps**:
1. Navigate to Leave module
2. Go to Leave Requests section
3. View list of all leave requests

**Expected Outcomes**:
- Leave Requests page displays table with:
  - Employee Name
  - Leave Type
  - From Date
  - To Date
  - Number of Days
  - Status (Pending, Approved, Rejected, Cancelled)
  - Actions (View, Edit if pending, Cancel)
- Filters available:
  - By Employee
  - By Leave Type
  - By Status
  - By Date Range
- Sorting available on all columns
- Pagination works if list is long
- Action buttons allow:
  - View details
  - Edit (if pending)
  - Cancel (if pending)
  - Approve/Reject (for managers)

**Success Criteria**:
- All requests are listed accurately
- Filters work correctly
- Status is clearly indicated

---

#### 5.4 Leave Approval (Manager View)
**Title**: Manager approves or rejects pending leave requests

**Assumptions**:
- User is logged in as a manager/admin
- Pending leave requests exist

**Steps**:
1. Navigate to Leave module
2. Go to My Leave Requests (manager view)
3. Filter for "Pending" requests
4. Click on a pending request
5. Review details:
   - Employee name
   - Leave type
   - Dates and number of days
   - Reason/Comment
6. Click "Approve" or "Reject" button
7. Add comment if rejecting

**Expected Outcomes**:
- Leave request details page opens
- Manager can see:
  - All leave request information
  - Employee profile information
  - Outstanding leave balance
- "Approve" button is available
- "Reject" button is available with optional comment field
- Upon approval:
  - Status changes to "Approved"
  - Employee receives notification
  - Dates show as approved leave in calendar
- Upon rejection:
  - Status changes to "Rejected"
  - Comment is visible to employee
  - Employee can reapply

**Success Criteria**:
- Approval/Rejection works correctly
- Status updates immediately
- Employee is notified
- Leave calendar is updated

---

#### 5.5 Leave Entitlements
**Title**: View leave entitlements and balance

**Assumptions**:
- User is logged in
- Leave entitlements are configured

**Steps**:
1. Navigate to Leave module
2. Go to Leave Entitlements
3. View available balance for different leave types

**Expected Outcomes**:
- Leave Entitlements page shows:
  - For each leave type:
    - Total Entitlement
    - Used Leave (number of days)
    - Available Balance
    - Carryover (if applicable)
- Displays entitlements for:
  - Annual Leave
  - Casual Leave
  - Medical Leave
  - Other configured leave types
- Information is current and accurate
- Previous years' information is accessible (if applicable)

**Success Criteria**:
- Entitlements are displayed correctly
- Balances are accurate
- Calculations are correct

---

#### 5.6 Assign Leave (Admin/Manager)
**Title**: Admin assigns leave directly to employees

**Assumptions**:
- User is logged in with admin role
- User is on Assign Leave page

**Steps**:
1. Navigate to Assign Leave
2. Fill form:
   - Employee: Select employee
   - Leave Type: Select type
   - From Date: Select date
   - To Date: Select date
   - Comment: Add comment
3. Click "Assign" button

**Expected Outcomes**:
- Assign Leave form opens
- Employee dropdown shows all employees
- Leave Type dropdown shows all available types
- Date pickers are functional
- System calculates days automatically
- Leave is assigned successfully
- No approval needed (admin assignment)
- Employee sees assigned leave in their records
- Leave affects available balance

**Success Criteria**:
- Leave assignment succeeds
- Balance is updated immediately
- Employee can see assigned leave

---

### 6. TIME MODULE

#### 6.1 Punch In/Out
**Title**: Employee punches in and out for work

**Assumptions**:
- User is logged in as employee
- User is on Dashboard or Time module

**Steps**:
1. Navigate to Time section or use Dashboard widget
2. Click "Punch In" button (when punched out)
3. Verify punch in time
4. Later, click "Punch Out" button
5. Verify punch out time

**Expected Outcomes**:
- When punched out:
  - "Punch In" button is visible
  - Clicking Punch In records current time
  - Status changes to "Punched In"
  - Punch In time is displayed
- When punched in:
  - "Punch Out" button is visible
  - Clicking Punch Out records current time
  - Status changes to "Punched Out"
  - Worked hours are calculated
  - Total worked time for day is shown
- Time is recorded accurately
- System prevents double punch (can't punch in if already punched in)

**Success Criteria**:
- Punch times are recorded accurately
- Status updates correctly
- Hours are calculated correctly

---

#### 6.2 Attendance Records
**Title**: View attendance history

**Assumptions**:
- User is logged in
- Attendance records exist

**Steps**:
1. Navigate to Attendance
2. View attendance calendar or list
3. Check punch records for specific dates

**Expected Outcomes**:
- Attendance page displays:
  - Calendar view or list view of attendance
  - For each day:
    - Punch In time
    - Punch Out time
    - Total worked hours
    - Status (Present, Absent, Half Day, Leave)
- Can filter by date range
- Can view month view
- Can download attendance report
- Holidays and weekends are marked

**Success Criteria**:
- Attendance records are accurate
- Calculations are correct
- Filtering works

---

#### 6.3 Timesheets
**Title**: Employee submits timesheets for approval

**Assumptions**:
- User is logged in as employee
- Timesheet period is available

**Steps**:
1. Navigate to Time module
2. Go to Timesheets
3. Create or edit timesheet for week
4. Enter work hours for each project (if applicable)
5. Submit timesheet
6. Verify it shows as "Submitted"

**Expected Outcomes**:
- Timesheet form shows:
  - Week start and end dates
  - Daily breakdown
  - Project/Task fields (if applicable)
  - Hours per day
  - Comments field
- Can enter hours for each day
- System totals weekly hours
- Submit button submits for approval
- Status changes to "Submitted" or "Pending Approval"
- Manager can approve/reject

**Success Criteria**:
- Timesheet submission works
- Status updates correctly
- Manager notification is sent

---

### 7. RECRUITMENT MODULE

#### 7.1 Job Vacancies
**Title**: View open job vacancies

**Assumptions**:
- User is logged in with recruitment access
- Job vacancies are created

**Steps**:
1. Navigate to Recruitment module
2. Go to Vacancies or Job Openings
3. View list of vacancies

**Expected Outcomes**:
- Vacancies page displays:
  - Job Title
  - Department
  - Number of Openings
  - Vacancy Status (Open, Filled, On Hold, Closed)
  - Posted Date
  - Actions (View Details, Edit, Interviews, Close)
- Can filter by:
  - Department
  - Status
  - Job Title
- Can add new vacancy
- Can edit existing vacancy
- Can view applicant count for each vacancy

**Success Criteria**:
- All vacancies are listed
- Filters work correctly
- Action buttons are functional

---

#### 7.2 Post Job Vacancy
**Title**: Create and post a new job vacancy

**Assumptions**:
- User is logged in with recruitment access
- User is on Vacancies page

**Steps**:
1. Click "Add Vacancy" button
2. Fill form:
   - Job Title: Select from available jobs
   - Department: Select department
   - Number of Openings: Enter count
   - Description: Enter job description
   - Qualifications: Enter required qualifications
   - Posted Date: Select date
   - Closing Date: Select closing date
   - Status: Set to "Open"
3. Click "Save" button

**Expected Outcomes**:
- Add Vacancy form opens
- Job Title dropdown shows available jobs
- Department is required
- Number of Openings is required
- Description field allows rich text
- Qualifications field is optional but recommended
- Posted Date is auto-filled with current date
- Closing Date can be selected from calendar
- Status shows "Open" by default
- Vacancy is created successfully
- Vacancy appears in vacancies list
- Vacancy is visible to candidates (if self-service enabled)

**Success Criteria**:
- Vacancy creation succeeds
- All required fields are validated
- Vacancy is published

---

#### 7.3 Manage Candidates
**Title**: View and manage job applications

**Assumptions**:
- User is logged in with recruitment access
- Candidates have applied for jobs
- Recruitment module is accessible

**Steps**:
1. Navigate to Recruitment module
2. Go to Candidates
3. View list of all candidates
4. Filter by vacancy or status
5. Click on a candidate to view details

**Expected Outcomes**:
- Candidates page displays table with:
  - Candidate Name
  - Email
  - Phone
  - Applied For (Job Title)
  - Application Status (Shortlisted, Interview Scheduled, Rejected, Offered, etc.)
  - Applied Date
  - Actions (View, Edit, Reject, Schedule Interview, etc.)
- Filters available:
  - By Job Title
  - By Status
  - By Application Date
- Sorting available on columns
- Can view candidate details:
  - Resume/CV
  - Cover Letter
  - Application Notes
  - Interview History
  - Communication History

**Success Criteria**:
- All candidates are listed
- Candidate information is accessible
- Filters work correctly

---

#### 7.4 Schedule Interview
**Title**: Schedule interviews with candidates

**Assumptions**:
- User is logged in with recruitment access
- Candidate has been shortlisted
- User is viewing a candidate

**Steps**:
1. Navigate to a candidate's profile
2. Click "Schedule Interview"
3. Fill interview form:
   - Interview Title: Enter title
   - Interview Date: Select date
   - Interview Time: Select time
   - Interviewer: Select employee
   - Interview Location/Meeting Link: Enter details
   - Comments: Add comments
4. Click "Schedule" button

**Expected Outcomes**:
- Interview scheduling form opens
- Date and time pickers are available
- Interviewer dropdown shows available employees
- Comments field is optional
- Interview is scheduled successfully
- Interview appears in candidate's timeline
- Candidate status updates to "Interview Scheduled"
- Interviewer receives notification
- Candidate may receive interview invitation (if enabled)

**Success Criteria**:
- Interview scheduling succeeds
- Notifications are sent
- Candidate status updates

---

#### 7.5 Job Interviews
**Title**: Track and manage job interviews

**Assumptions**:
- User is logged in with recruitment access
- Interviews are scheduled

**Steps**:
1. Navigate to Recruitment module
2. Go to Interviews section
3. View scheduled interviews
4. Click on interview to update

**Expected Outcomes**:
- Interviews page displays:
  - Interview Title
  - Candidate Name
  - Interviewed By (interviewer name)
  - Interview Date/Time
  - Status (Scheduled, Pending, Completed, Cancelled)
  - Rating/Notes
- Can filter by:
  - Candidate
  - Interviewer
  - Status
  - Date Range
- Can reschedule interview
- Can cancel interview
- Can add interview feedback:
  - Overall Rating
  - Competency Ratings
  - Comments
  - Recommendation (Pass, Fail, Maybe)

**Success Criteria**:
- Interviews are tracked correctly
- Feedback can be recorded
- Status updates appropriately

---

#### 7.6 Make Job Offer
**Title**: Generate and send job offer to candidate

**Assumptions**:
- User is logged in with recruitment access
- Candidate has passed interviews
- User is viewing candidate profile

**Steps**:
1. Navigate to candidate's profile
2. Click "Make Offer" or similar action
3. Fill offer form:
   - Job Title: Auto-filled from vacancy
   - Job Location: Select location
   - Salary: Enter salary
   - Start Date: Select date
   - Offer Letter: Preview/Generate
4. Click "Send Offer" button

**Expected Outcomes**:
- Offer form opens
- Offer details can be customized
- Offer letter is generated
- Offer can be sent to candidate via email
- Candidate status changes to "Offered"
- Offer appears in candidate timeline
- Candidate can accept/reject offer (if self-service enabled)
- Offer can be printed

**Success Criteria**:
- Offer is generated correctly
- Offer is sent to candidate
- Candidate status updates

---

### 8. PERFORMANCE MODULE

#### 8.1 Performance Reviews
**Title**: Conduct and manage employee performance reviews

**Assumptions**:
- User is logged in with access to Performance module
- Performance reviews are configured

**Steps**:
1. Navigate to Performance module
2. Go to Reviews section
3. View scheduled reviews
4. Click on a review

**Expected Outcomes**:
- Reviews page displays:
  - Employee Name
  - Review Period
  - Reviewer/Supervisor
  - Review Status (Not Started, In Progress, Completed, Draft)
  - Rating (if completed)
  - Due Date
- Can filter by:
  - Employee
  - Reviewer
  - Status
  - Period
- Can view/edit review details:
  - Goals/KPIs
  - Feedback sections
  - Competency ratings
  - Overall rating
  - Comments

**Success Criteria**:
- Reviews are listed correctly
- Review details are accessible
- Feedback can be recorded

---

#### 8.2 Self Review
**Title**: Employee submits self-review

**Assumptions**:
- User is logged in as employee
- Self review is pending

**Steps**:
1. Navigate to Dashboard or Performance module
2. Go to Self Reviews or My Actions
3. Click on pending self review
4. Fill self review form:
   - Goals/Achievements: Describe accomplishments
   - Competencies: Rate self on competencies
   - Areas for Improvement: Identify areas
   - Comments: Provide overall comments
5. Click "Save" or "Submit" button

**Expected Outcomes**:
- Self review form opens
- Form has sections for:
  - Achievements/Goals
  - Self-rating on competencies
  - Development areas
  - General comments
- Form can be saved as draft before submission
- Form can be submitted for supervisor review
- Status changes to "Submitted"
- Supervisor receives notification
- Self review appears in performance record

**Success Criteria**:
- Self review is saved/submitted
- Status updates correctly
- Supervisor is notified

---

### 9. DIRECTORY MODULE

#### 9.1 Employee Directory
**Title**: Search and view employee directory

**Assumptions**:
- User is logged in
- Employee directory is accessible

**Steps**:
1. Navigate to Directory from main menu
2. View employee directory listing
3. Search for employees
4. Filter by department

**Expected Outcomes**:
- Directory page displays:
  - Employee List with:
    - Name
    - Job Title
    - Department
    - Email
    - Phone
    - Photo (if available)
  - Search functionality for:
    - Employee Name
    - Email
    - Phone
    - Job Title
  - Filter by:
    - Department
    - Location
    - Job Title
- Can click on employee to view profile (with permission)
- Can export directory (if enabled)

**Success Criteria**:
- All employees are searchable
- Search and filters work correctly
- Employee information is accessible

---

### 10. BUZZ MODULE

#### 10.1 Create Buzz Post
**Title**: Employee creates a social post

**Assumptions**:
- User is logged in
- Buzz module is enabled

**Steps**:
1. Navigate to Buzz from main menu
2. Click "Share" or "Post" button
3. Enter post content:
   - Text message
   - Upload image (optional)
   - Tag employees (optional)
4. Click "Post" button

**Expected Outcomes**:
- Post creation form opens
- Text input area allows message
- Image upload is optional
- Can tag colleagues
- Can add hashtags
- Post is published successfully
- Post appears in Buzz feed
- Post shows author name, timestamp
- Post allows likes/comments from others

**Success Criteria**:
- Post is created and published
- Post appears in feed
- Post is visible to appropriate users

---

#### 10.2 Like and Comment on Posts
**Title**: Interact with Buzz posts

**Assumptions**:
- User is logged in
- Buzz posts exist

**Steps**:
1. Navigate to Buzz
2. View posts in feed
3. Click "Like" on a post
4. Click "Comment" on a post
5. Add comment text
6. Submit comment

**Expected Outcomes**:
- Each post shows:
  - Author name and photo
  - Post timestamp
  - Post content
  - Like button and count
  - Comment button and count
- Can like a post (toggles like on/off)
- Can add comments to posts
- Comments display with:
  - Commenter name and photo
  - Comment text
  - Comment timestamp
- Comment appears immediately after submission
- Like count updates in real-time

**Success Criteria**:
- Likes are recorded correctly
- Comments are posted and displayed
- Interactions update immediately

---

### 11. MAINTENANCE MODULE

#### 11.1 Employees on Leave
**Title**: View employees on leave for administrative purposes

**Assumptions**:
- User is logged in with appropriate access
- User is on Maintenance module

**Steps**:
1. Navigate to Maintenance module
2. View Employees on Leave section
3. Check for employees on leave
4. View leave dates and types

**Expected Outcomes**:
- Employees on Leave displays:
  - Employee Name
  - Leave Type
  - From Date
  - To Date
  - Number of Days
  - Leave Status
- Information is current
- Can be used for coverage planning
- Can export list if needed

**Success Criteria**:
- Information is accurate and current
- Useful for HR planning

---

### 12. CLAIM MODULE

#### 12.1 Employee Expense Claims
**Title**: Employee submits expense claim

**Assumptions**:
- User is logged in as employee
- Claim module is enabled
- Employee has business expenses

**Steps**:
1. Navigate to Claim module
2. Click "Submit Claim" or "Add Claim"
3. Fill claim form:
   - Claim Type: Select type (Travel, Meals, etc.)
   - Amount: Enter amount
   - Currency: Select currency
   - Date: Select claim date
   - Description: Enter details
   - Attachment: Upload receipt (if required)
4. Click "Submit" button

**Expected Outcomes**:
- Claim form opens
- Claim Type dropdown shows available types
- Amount field accepts numeric input
- Currency options are available
- Description field allows details
- Receipt/document can be uploaded
- Claim is submitted successfully
- Status shows "Pending Approval"
- Manager receives notification for approval

**Success Criteria**:
- Claim submission succeeds
- Status updates correctly
- Manager is notified

---

### 13. USER PROFILE & SETTINGS

#### 13.1 View User Profile
**Title**: User views their profile information

**Assumptions**:
- User is logged in
- User clicks on profile icon/menu

**Steps**:
1. Click on user profile icon in top navigation
2. View profile dropdown menu
3. Click "My Profile" or similar option
4. View profile page

**Expected Outcomes**:
- Profile page shows:
  - User name and photo
  - Current job title
  - Department
  - Email
  - Contact information
  - Access role
- Options available:
  - Edit Profile
  - Change Password
  - Logout

**Success Criteria**:
- Profile information is accurate
- Profile page is accessible
- Navigation options are available

---

#### 13.2 Change Password
**Title**: User changes their login password

**Assumptions**:
- User is logged in
- User is on profile or settings page

**Steps**:
1. Navigate to Change Password
2. Fill change password form:
   - Current Password: Enter existing password
   - New Password: Enter new password
   - Confirm Password: Re-enter new password
3. Click "Change" button

**Expected Outcomes**:
- Change Password form opens
- Validates current password before allowing change
- New password must meet strength requirements (if applicable):
  - Minimum length (e.g., 8 characters)
  - Mix of uppercase, lowercase, numbers, special characters
- Confirm Password must match New Password
- Password change succeeds
- Success message is displayed
- User remains logged in or is logged out (depending on system)
- Next login uses new password

**Success Criteria**:
- Password change succeeds
- New password is required for next login
- Old password no longer works

---

#### 13.3 Logout
**Title**: User logs out of the system

**Assumptions**:
- User is logged in

**Steps**:
1. Click on user profile icon in top navigation
2. Click "Logout" option
3. Confirm logout if prompted

**Expected Outcomes**:
- Session is terminated
- User is redirected to login page
- User cannot access dashboard or any protected pages
- Browser back button does not return to dashboard
- Login page is displayed for next access

**Success Criteria**:
- Logout succeeds
- Session is properly terminated
- User is returned to login page

---

## Assumptions

### General Assumptions
1. **Network Connectivity**: Stable internet connection is available throughout testing
2. **Browser Support**: Testing performed on supported browsers (Chrome, Firefox, Edge)
3. **Data Availability**: Test data is pre-populated in the OrangeHRM system
4. **Environment**: Testing on stable pre-production environment
5. **User Roles**: 
   - Admin role has access to all modules
   - Employee role has restricted access
   - Manager role has approval capabilities
6. **Time Zones**: System handles time zones correctly based on user location
7. **Database**: Database backups are available before test execution
8. **Fresh State**: Each test scenario assumes a fresh or known system state

### Data Assumptions
1. Valid test user credentials are provided: Admin / admin123
2. At least 10+ employees exist in the system for testing
3. At least 2-3 job vacancies are posted
4. Leave types and entitlements are configured
5. Department structure is established:
   - Engineering
   - Human Resources
   - Administration
   - Client Services
6. Locations are configured:
   - Texas R&D
   - New York Sales Office
7. Historical data (previous leave requests, timesheets, reviews) exists for testing

### Access & Permission Assumptions
1. Test user (Admin) has full system access
2. Employee users have access only to their own information (with exceptions for My Info)
3. Managers can approve/reject leave requests for their team
4. HR/Recruitment team can manage candidates and job postings
5. Supervisors can conduct performance reviews for their team members

### System Assumptions
1. Email notifications are configured (though may not be verified in test environment)
2. Document upload functionality works (for resumes, images, receipts)
3. Date calculations account for weekends and holidays
4. Pagination works for lists with 100+ records
5. Search functionality uses indexed fields for performance
6. System maintains audit trails for compliance (if applicable)

---

## Test Execution Guidelines

### Test Data Management
- Use consistent naming conventions for test data
- Document all test data created for traceability
- Clean up test data after execution (or mark for cleanup)
- Preserve data for regression testing

### Test Recording
- Document test results in the test management system
- Include screenshots of failures
- Record exact steps that failed
- Note environment configuration at time of test

### Defect Reporting
When a defect is found:
1. Document the exact steps to reproduce
2. Include expected vs actual behavior
3. Attach relevant screenshots/logs
4. Note severity and priority
5. Identify if defect is blocking other tests

### Test Priorities

**Tier 1 (Critical - Must Pass)**:
- Login/Authentication
- Employee CRUD operations
- Leave request and approval flow
- Timesheet submission
- Dashboard loading and core widgets

**Tier 2 (High - Should Pass)**:
- All Admin module operations
- Performance reviews
- Recruitment workflow
- Claim submission
- Directory functionality

**Tier 3 (Medium - Should Address)**:
- Buzz social features
- Advanced search/filtering
- Export functionality
- User preference settings

---

## Test Deliverables

1. **Automated Test Scripts**: Playwright + Cucumber test scenarios
2. **Test Execution Report**: Pass/Fail summary with metrics
3. **Defect Report**: List of identified defects with severity
4. **Test Coverage Report**: Coverage metrics by module
5. **Regression Test Pack**: Reusable test cases for future releases

---

## Document Revision

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-04-18 | QA Team | Initial test plan creation |

---

**End of Document**
