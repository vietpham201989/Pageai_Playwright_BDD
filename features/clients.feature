Feature: Clients Management
  As a user
  I want to manage clients
  So that I can keep track of my clients

  Background:
    Given I login to dashboard

  Scenario: Create new Agency client with random data
    Given I am on Clients page
    When I create a new client with the following details:
      | First Name | Last Name | Client Type |
      | RANDOM     | RANDOM    | Agency      |
    Then I should be navigated to the newly created client page
    When I am back to the Clients page
    Then I should see the client in the list
    When I archive the client
    Then I should not see the client in the list

  Scenario: Create new Court client with random data
    Given I am on Clients page
    When I create a new client with the following details:
      | First Name | Last Name | Client Type |
      | RANDOM     | RANDOM    | Court       |
    Then I should be navigated to the newly created client page
    When I am back to the Clients page
    Then I should see the client in the list
    When I archive the client
    Then I should not see the client in the list

  Scenario: Search for a client then archive it
    Given I am on Clients page
    When I create a new client with the following details:
      | First Name | Last Name | Client Type |
      | RANDOM     | RANDOM    | Court       |
    Then I should be navigated to the newly created client page
    When I am back to the Clients page
    When I search for a client with the following details:
      | First Name | Last Name |
      | RANDOM     | RANDOM    |
    Then I should see the client in the list
    When I archive the client
    Then I should not see the client in the list

