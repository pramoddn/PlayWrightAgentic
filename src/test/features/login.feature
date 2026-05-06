@auth
Feature: Authentication and Login
    Test login functionality and user access control

    Background:
        Given the user is on the OrangeHRM login page

    @smoke @login
    Scenario: Successful admin login
        Given the user is on the OrangeHRM login page
        When the user enters username "Admin"
        And the user enters password "admin123"
        And the user clicks the Login button
        Then the user should be redirected to the Dashboard page
        And the Dashboard page should display all main widgets

    @regression @login
    Scenario: Invalid username login attempt
        Given the user is on the OrangeHRM login page
        When the user enters username "InvalidUser"
        And the user enters password "admin123"
        And the user clicks the Login button
        Then an error message should be displayed

    @regression @login
    Scenario: Invalid password login attempt
        Given the user is on the OrangeHRM login page
        When the user enters username "Admin"
        And the user enters password "wrongpassword"
        And the user clicks the Login button
        Then an error message should be displayed

    @regression @login
    Scenario: Empty username field validation
        Given the user is on the OrangeHRM login page
        When the user leaves the username field empty
        And the user clicks the Login button
        Then the login form should not be submitted

    @regression @login
    Scenario: Empty password field validation
        Given the user is on the OrangeHRM login page
        When the user leaves the password field empty
        And the user clicks the Login button
        Then the login form should not be submitted

    @smoke
    Scenario: Forgot password link is accessible
        Given the user is on the OrangeHRM login page
        When the user clicks the Forgot password link
        Then the password reset page should be displayed
