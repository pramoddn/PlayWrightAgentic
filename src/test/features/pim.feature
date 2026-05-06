@pim
Feature: PIM Module - Personnel Information Management
    Test employee management and information

    Background:
        Given the user is logged in as "Admin"
        And the user is on the PIM module

    @smoke @pim
    Scenario: PIM page displays employee list
        Given the user is logged in as "Admin"
        When the user navigates to the PIM module
        Then the PIM Employee List page should be displayed
        And the Employees table should display employees

    @regression @pim
    Scenario: View employee information
        Given the user is on the PIM Employee List page
        When the user searches for an employee by name
        Then the search results should display the employee
        And the user should be able to click on the employee

    @regression @pim
    Scenario: Add new employee
        Given the user is on the PIM Employee List page
        When the user clicks the Add Employee button
        Then the Add Employee form should be displayed
        And the form should contain required fields

    @regression @pim
    Scenario: Employee form contains required fields
        Given the user is on the Add Employee page
        Then the form should have the following fields:
            | First Name   |
            | Last Name    |
            | Employee ID  |
            | Job Title    |
            | Department   |
            | Hire Date    |

    @regression @pim
    Scenario: Search employee by name
        Given the user is on the PIM Employee List page
        When the user searches for employee by name "akash"
        Then the Employees table should be updated with search results

    @regression @pim
    Scenario: Employee records display required columns
        Given the user is on the PIM Employee List page
        Then the Employees table should have the following columns:
            | Employee ID    |
            | First Name     |
            | Last Name      |
            | Job Title      |
            | Department     |

    @regression @pim
    Scenario: Edit employee information
        Given the user is viewing an employee record
        When the user clicks the Edit button
        Then the Edit Employee form should be displayed
        And the form fields should be populated with employee data
