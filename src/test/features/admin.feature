@admin
Feature: Admin Module - User Management
    Test system user management and administration

    Background:
        Given the user is logged in as "Admin"
        And the user is on the Admin page

    @smoke @admin
    Scenario: Admin page displays system users list
        Given the user is logged in as "Admin"
        When the user navigates to the Admin module
        Then the Admin page should be displayed
        And the System Users table should display users

    @regression @admin
    Scenario: Search system user by username
        Given the user is on the Admin page
        When the user searches for user by username "Admin"
        Then the search results should display the Admin user
        And the System Users table should be updated

    @regression @admin
    Scenario: Add new system user
        Given the user is on the Admin page
        When the user clicks the Add User button
        Then the Add User form should be displayed
        And the form should contain fields for username and password

    @regression @admin
    Scenario: System Users table has required columns
        Given the user is on the Admin page
        Then the System Users table should have the following columns:
            | Username      |
            | User Role     |
            | Employee Name |
            | Status        |
            | Actions       |

    @regression @admin
    Scenario: User Management tab is accessible
        Given the user is on the Admin page
        When the user clicks on the User Management tab
        Then the System Users section should be displayed

    @regression @admin
    Scenario: Job administration tab is accessible
        Given the user is on the Admin page
        When the user clicks on the Job tab
        Then the Job management section should be displayed

    @regression @admin
    Scenario: Organization administration tab is accessible
        Given the user is on the Admin page
        When the user clicks on the Organization tab
        Then the Organization management section should be displayed
