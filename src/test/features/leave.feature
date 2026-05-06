@leave
Feature: Leave Module - Leave Management
    Test leave request and approval workflow

    Background:
        Given the user is logged in as "Admin"
        And the user is on the Leave module

    @smoke @leave
    Scenario: Leave page displays leave requests
        Given the user is logged in as "Admin"
        When the user navigates to the Leave module
        Then the Leave page should be displayed
        And the Leave Requests table should be visible

    @regression @leave
    Scenario: Apply for annual leave
        Given the user is on the Leave page
        When the user clicks the Apply Leave button
        Then the Apply Leave form should be displayed
        And the Leave Type field should contain available leave types

    @regression @leave
    Scenario: Leave form contains required date fields
        Given the user is on the Apply Leave form
        Then the form should have the following fields:
            | Leave Type |
            | From Date  |
            | To Date    |
            | Comment    |

    @regression @leave
    Scenario: Fill and submit leave application
        Given the user is on the Apply Leave form
        When the user selects leave type "Annual Leave"
        And the user selects From Date
        And the user selects To Date
        And the user submits the leave application
        Then a success message should be displayed

    @regression @leave
    Scenario: View leave entitlements
        Given the user is on the Leave page
        When the user navigates to Leave Entitlements section
        Then the entitlements for different leave types should be displayed

    @regression @leave
    Scenario: Leave Requests table has required columns
        Given the user is on the Leave page
        Then the Leave Requests table should have the following columns:
            | From Date     |
            | To Date       |
            | Number of Days|
            | Status        |

    @regression @leave
    Scenario: Assign leave to employee (Admin)
        Given the user is on the Leave page
        When the user clicks the Assign Leave button
        Then the Assign Leave form should be displayed
        And the Employee field should be available
