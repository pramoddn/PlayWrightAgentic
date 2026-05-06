@dashboard
Feature: Dashboard Functionality
    Verify dashboard widgets and navigation

    Background:
        Given the user is logged in as "Admin"
        And the user is on the Dashboard page

    @smoke @dashboard
    Scenario: Dashboard loads with all widgets
        Given the user is logged in as "Admin"
        When the user navigates to the Dashboard
        Then the Dashboard page should be displayed
        And the Time at Work widget should be visible
        And the My Actions widget should be visible
        And the Quick Launch section should be visible
        And the Buzz Latest Posts should be visible

    @regression @dashboard
    Scenario: Navigate to Admin module from Dashboard
        Given the user is on the Dashboard page
        When the user clicks on the Admin link
        Then the Admin page should be displayed

    @regression @dashboard
    Scenario: Navigate to PIM module from Dashboard
        Given the user is on the Dashboard page
        When the user clicks on the PIM link
        Then the PIM page should be displayed

    @regression @dashboard
    Scenario: Navigate to Leave module from Dashboard
        Given the user is on the Dashboard page
        When the user clicks on the Leave link
        Then the Leave page should be displayed

    @regression @dashboard
    Scenario: Navigate to Recruitment module from Dashboard
        Given the user is on the Dashboard page
        When the user clicks on the Recruitment link
        Then the Recruitment page should be displayed

    @regression @dashboard
    Scenario: Navigate to My Info from Dashboard
        Given the user is on the Dashboard page
        When the user clicks on the My Info link
        Then the My Info page should be displayed

    @smoke @dashboard
    Scenario: User logout from Dashboard
        Given the user is on the Dashboard page
        When the user clicks on the profile dropdown
        And the user clicks the Logout button
        Then the user should be redirected to the login page

    @regression @dashboard
    Scenario: Quick Launch buttons are accessible
        Given the user is on the Dashboard page
        Then the Quick Launch section should contain buttons
