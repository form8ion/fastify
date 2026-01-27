Feature: Testing

  Scenario: Scaffold with testing
    Given the project will be integration tested
    When the project is scaffolded
    Then testing is configured

  Scenario: Scaffold without testing
    Given the project will not be integration tested
    When the project is scaffolded
    Then testing is not configured
