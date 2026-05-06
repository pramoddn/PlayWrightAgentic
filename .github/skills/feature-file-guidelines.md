# Feature File Guidelines

## File Location
All feature files go in: `src/test/features/*.feature`

## Structure Template

```gherkin
@tag
Feature: Feature Name
    Brief description of the feature being tested

    Background:
        Given common preconditions shared by all scenarios

    @smoke @tag1
    Scenario: Descriptive scenario name
        Given a precondition
        When an action is performed
        Then expected outcome occurs

    @regression @tag2
    Scenario Outline: Data-driven scenario name
        Given a precondition with "<parameter>"
        When an action is performed with "<data>"
        Then expected outcome with "<expected>"

        Examples:
            | parameter | data   | expected |
            | value1    | data1  | result1  |
            | value2    | data2  | result2  |
```

## Tagging Conventions

| Tag | Purpose |
|-----|---------|
| `@smoke` | Quick validation tests |
| `@regression` | Full regression suite |
| `@wip` | Work in progress, skip in CI |
| `@ignore` | Temporarily disabled |
| `@api` | API-level tests |
| `@ui` | UI tests |
| `@<module>` | Module-specific (e.g., `@pharmacy`, `@prescription`) |

## Gherkin Best Practices

### Do's
- Write scenarios from the user's perspective
- Use declarative, business-language steps
- Keep scenarios independent (no dependencies between scenarios)
- Use Background for common setup across all scenarios in a file
- Use Scenario Outline for data-driven tests with multiple examples
- Include meaningful tags for filtering and reporting
- Use 2-space indentation (Cucumber.js convention)

### Don'ts
- Don't include technical implementation details
- Don't use "click button" or "enter text" language
- Don't create scenarios that depend on other scenarios
- Don't put assertions in Given or When steps
- Don't use hard-coded waits in step language

## Step Writing Patterns

### Given (Preconditions)
```gherkin
Given the user is logged in as a "Prescriber"
Given the patient "John Doe" exists in the system
Given the pharmacy "CVS Main Street" is selected
```

### When (Actions)
```gherkin
When the user searches for drug "Aspirin"
When the user submits the prescription
When the user selects the dosage "100mg"
```

### Then (Assertions)
```gherkin
Then the prescription should be saved successfully
Then the drug list should contain "Aspirin 100mg"
Then an error message "Invalid dosage" should be displayed
```

## Scenario Outline Example (Data-Driven)

```gherkin
@regression @pharmacy
Scenario Outline: Search for pharmacy by different criteria
    Given the user is on the pharmacy search page
    When the user searches for pharmacy by "<searchType>" with value "<searchValue>"
    Then the search results should display "<expectedPharmacy>"

    Examples:
        | searchType | searchValue | expectedPharmacy    |
        | name       | CVS         | CVS Pharmacy        |
        | zip        | 90210       | Beverly Hills CVS   |
        | phone      | 555-1234    | Main Street Pharmacy|
```

## Role-Based Testing Pattern

```gherkin
@auth
Scenario Outline: Verify role-based access
    Given the user is logged in as "<role>"
    When the user navigates to "<page>"
    Then the user should "<access>" the page

    Examples:
        | role        | page              | access         |
        | Prescriber  | Prescriptions     | see            |
        | Pharmacist  | Prescriptions     | see            |
        | Patient     | Prescriptions     | not see        |
```

## Cucumber.js-Specific Features

### DocString (Multi-line text)
```gherkin
When the user enters the following XML:
    """
    <prescription>
        <drug>Aspirin</drug>
        <dosage>100mg</dosage>
    </prescription>
    """
```

### Data Tables
```gherkin
When the user fills in the prescription form:
    | Field    | Value      |
    | Drug     | Aspirin    |
    | Dosage   | 100mg      |
    | Quantity | 30         |
```
