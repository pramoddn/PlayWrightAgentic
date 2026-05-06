@recruitment
Feature: Recruitment Module - Job Management
    Test recruitment and candidate management

    Background:
        Given the user is logged in as "Admin"
        And the user is on the Recruitment module

    @smoke @recruitment
    Scenario: Recruitment page displays candidates
        Given the user is logged in as "Admin"
        When the user navigates to the Recruitment module
        Then the Recruitment page should be displayed
        And the Candidates table should be visible

    @regression @recruitment
    Scenario: View job vacancies
        Given the user is on the Recruitment page
        When the user navigates to the Vacancies tab
        Then the Vacancies list should be displayed
        And the Vacancies table should show open job positions

    @regression @recruitment
    Scenario: View job interviews
        Given the user is on the Recruitment page
        When the user navigates to the Interviews tab
        Then the Interviews list should be displayed

    @regression @recruitment
    Scenario: Search candidate by name
        Given the user is on the Recruitment page
        When the user searches for candidate by name
        Then the Candidates table should be updated with search results

    @regression @recruitment
    Scenario: Candidates table has required columns
        Given the user is on the Recruitment page
        Then the Candidates table should have the following columns:
            | Candidate Name      |
            | Email               |
            | Applied For         |
            | Application Status  |

    @regression @recruitment
    Scenario: Add new candidate
        Given the user is on the Recruitment page
        When the user clicks the Add Candidate button
        Then the Add Candidate form should be displayed

    @regression @recruitment
    Scenario: Candidate form has required fields
        Given the user is on the Add Candidate form
        Then the form should contain the following fields:
            | First Name  |
            | Email       |
            | Job Title   |

    @regression @recruitment
    Scenario: Filter candidates by application status
        Given the user is on the Recruitment page
        When the user filters candidates by status "Shortlisted"
        Then the Candidates table should display only shortlisted candidates
