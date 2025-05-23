Feature: Clients Management
  As a user
  I want to manage clients
  So that I can keep track of my clients

  Background:
    Given I login to dashboard

  Scenario: Create new client with random data
    Given I am on Clients page
    When I create a new client with "<First Name>" and "<Last Name>" with client type "<Client Type>"
    Then I should be navigated to the newly created client page
    When I am back to the Clients page
    Then I should see the client in the list
    When I archive the client
    Then I should not see the client in the list

    Examples:
      | First Name | Last Name | Client Type |
      | RANDOM     | RANDOM    | Agency      |
      | RANDOM     | RANDOM    | Court       |

  Scenario: Search for a client
    Given I am on Clients page
    When I create a random client
    Then I should be navigated to the newly created client page
    When I am back to the Clients page
    And I search for a client with the following details:
      | First Name | Last Name |
      | RANDOM     | RANDOM    |
    Then I should see the client in the list
    And I archive the client

  Scenario: Archive a client
    Given I am on Clients page
    When I create a random client
    Then I should be navigated to the newly created client page
    And I am back to the Clients page
    And I archive the client
    Then I should not see the client in the list

