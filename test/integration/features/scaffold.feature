Feature: Scaffolder

  Scenario: Scaffold
    When the project is scaffolded
    Then dependencies should be defined for a fastify server
