Feature: Scaffolder

  Scenario: Scaffold
    Given the project will not be integration tested
    When the project is scaffolded
    Then dependencies should be defined for a fastify server
