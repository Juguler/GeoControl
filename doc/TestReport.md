# Test Report

<The goal of this document is to explain how the application was tested, detailing how the test cases were defined and what they cover>

# Contents

- [Test Report](#test-report)
- [Contents](#contents)
- [Dependency graph](#dependency-graph)
- [Integration approach](#integration-approach)
- [Tests](#tests)
- [Coverage](#coverage)
  - [Coverage of FR](#coverage-of-fr)
  - [Coverage white box](#coverage-white-box)

# Dependency graph

     <report the here the dependency graph of EzElectronics>

# Integration approach

    <Write here the integration sequence you adopted, in general terms (top down, bottom up, mixed) and as sequence

    (ex: step1: unit A, step 2: unit A+B, step 3: unit A+B+C, etc)>

    <Some steps may  correspond to unit testing (ex step1 in ex above)>

    <One step will  correspond to API testing, or testing unit route.js>

# Tests

<in the table below list the test cases defined For each test report the object tested, the test level (API, integration, unit) and the technique used to define the test case (BB/ eq partitioning, BB/ boundary, WB/ statement coverage, etc)> <split the table if needed>
Network table:

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
| get all networks: returns empty array when no networks exist | NetworkRoutes, NetworkController, NetworkRepository | API | Boundary |
| get all networks: returns single network when one network exists | NetworkRoutes, NetworkController, NetworkRepository | API | Equivalence Partitioning |
| get all networks: returns multiple networks when multiple network exist | NetworkRoutes, NetworkController, NetworkRepository | API | Equivalence Partitioning |
| get all networks | NetworkRoutes, NetworkController | Integration | Equivalence Partitioning |
| get all networks | NetworkController, NetworkRepository | Integration | Equivalence Partitioning |
| returns all networks | NetworkRepository | Unit | Statement Coverage |
| authentication | NetworkRoutes | API | Error Testing |
| allows access to viewer role | NetworkRoutes | API | Authorization Testing |
| get network by code | NetworkRoutes, NetworkController, NetworkRepository | API | Equivalence Partitioning |
| get network by code: 404 NotFoundError | NetworkRoutes, NetworkController, NetworkRepository | API | Error Testing |
| get network by code | NetworkRoutes, NetworkController | Integration | Equivalence Partitioning |
| get network by code: 404 NotFoundError | NetworkRoutes, NetworkController | Integration | Error Testing |
| get network by code | NetworkController, NetworkRepository | Integration | Equivalence Partitioning |
| get network by code: 404 NotFoundError | NetworkController, NetworkRepository | Integration | Error Testing |
| returns network if found | NetworkRepository | Unit | Statement Coverage |
| throws not found if not found | NetworkRepository | Unit | Exception Coverage |
| get network by code: not found | NetworkRepository | Unit | Error Testing |
| throws NotFoundError if not found | NetworkRepository | Unit | Exception Coverage |
| returns network when found | NetworkRepository | Unit | Statement Coverage |
| requires authentication | NetworkRoutes | API | Authorization Testing |
| create network | NetworkRoutes, NetworkController, NetworkRepository | API | Equivalence Partitioning |
| create network: 409 ConflictError | NetworkRoutes, NetworkController, NetworkRepository | API | Error Testing |
| create a network | NetworkRoutes, NetworkController | Integration | Equivalence Partitioning |
| create network: 409 ConflictError | NetworkRoutes, NetworkController | Integration | Error Testing |
| create network | NetworkController, NetworkRepository | Integration | Equivalence Partitioning |
| create network: 409 ConflictError | NetworkController, NetworkRepository | Integration | Error Testing |
| creates a network if no conflict | NetworkRepository | Unit | Statement Coverage |
| throws conflict if code exists | NetworkRepository | Unit | Exception Coverage |
| create network | NetworkRepository | Unit | Equivalence Partitioning |
| create network: conflict | NetworkRepository | Unit | Error Testing |
| throws ConflictError if code exists | NetworkRepository | Unit | Exception Coverage |
| creates network successfully when no conflict | NetworkRepository | Unit | Statement Coverage |
| allows access to operator role | NetworkRoutes | API | Authorization Testing |
| denies access to viewer role | NetworkRoutes | API | Authorization Testing |
| create a network: 401 UnauthorizedError | NetworkRoutes | Integration | Error Testing |
| create a network: 403 InsufficientRightsError | NetworkRoutes | Integration | Error Testing |
| create network: 500 InternalServerError | NetworkRoutes | Integration | Error Testing |
| update network name | NetworkRoutes, NetworkController, NetworkRepository | API | Equivalence Partitioning |
| updates network code | NetworkRoutes, NetworkController, NetworkRepository | API | Equivalence Partitioning |
| update network: 404 NotFoundError | NetworkRoutes, NetworkController, NetworkRepository | API | Error Testing |
| update network: 409 ConflictError | NetworkRoutes, NetworkController, NetworkRepository | API | Error Testing |
| update a network | NetworkRoutes, NetworkController | Integration | Equivalence Partitioning |
| update a network: 401 UnauthorizedError | NetworkRoutes | Integration | Error Testing |
| update a network: 403 InsufficientRightsError | NetworkRoutes | Integration | Error Testing |
| update network: 500 InternalServerError | NetworkRoutes | Integration | Error Testing |
| update network | NetworkController, NetworkRepository | Integration | Equivalence Partitioning |
| update network: 404 NotFoundError | NetworkController, NetworkRepository | Integration | Error Testing |
| update network: 409 ConflictError | NetworkController, NetworkRepository | Integration | Error Testing |
| updates and returns network if found and no conflict | NetworkRepository | Unit | Statement Coverage |
| throws not found if network does not exist | NetworkRepository | Unit | Exception Coverage |
| throws conflict if code already exists | NetworkRepository | Unit | Exception Coverage |
| update network | NetworkRepository | Unit | Equivalence Partitioning |
| update network: not found | NetworkRepository | Unit | Error Testing |
| update network: conflict | NetworkRepository | Unit | Error Testing |
| throws NotFoundError if network does not exist | NetworkRepository | Unit | Exception Coverage |
| throws ConflictError if new code already exists (real logic) | NetworkRepository | Unit | Exception Coverage |
| updates network successfully when no conflicts | NetworkRepository | Unit | Statement Coverage |
| updates network code successfully when new code doesn't conflict | NetworkRepository | Unit | Statement Coverage |
| update network: same code | NetworkRepository | Unit | Boundary |
| delete network | NetworkRoutes, NetworkController, NetworkRepository | API | Equivalence Partitioning |
| delete network: 404 NotFoundError | NetworkRoutes, NetworkController, NetworkRepository | API | Error Testing |
| delete a network | NetworkRoutes, NetworkController | Integration | Equivalence Partitioning |
| delete a network: 401 UnauthorizedError | NetworkRoutes | Integration | Error Testing |
| delete a network: 403 InsufficientRightsError | NetworkRoutes | Integration | Error Testing |
| delete network: 500 InternalServerError | NetworkRoutes | Integration | Error Testing |
| delete network | NetworkController, NetworkRepository | Integration | Equivalence Partitioning |
| delete network: 404 NotFoundError | NetworkController, NetworkRepository | Integration | Error Testing |
| removes the network if found | NetworkRepository | Unit | Statement Coverage |
| throws if not found | NetworkRepository | Unit | Exception Coverage |
| delete network | NetworkRepository | Unit | Equivalence Partitioning |
| delete network: not found | NetworkRepository | Unit | Error Testing |
| throws NotFoundError if network does not exist (real logic) | NetworkRepository | Unit | Exception Coverage |
| deletes network successfully when found | NetworkRepository | Unit | Statement Coverage |
| delete network: cascades deletion | NetworkRoutes, NetworkRepository | API | Data Integrity |
| delete network: verify cascade deletion | NetworkRepository | Unit | Data Integrity |
| create network: code with special characters | NetworkRepository | Unit | Boundary |
| Possible edge case: no authorization header | NetworkRoutes | Integration | Error Testing |

Gateway table:

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
|                |                  |            |                |

Sensor table:

SensorController integration:

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
| Get all sensors | SensorController | Integration | WB/ Statement Coverage |
| Get all sensors: network/gateway not found | SensorController | Integration | BB/ Exception Partitioning |
| Get sensor | SensorController | Integration | BB/ Equivalence Partitioning |
| Get sensor: sensor/gateway/network not found | SensorController | Integration | Exception Partitioning |
| Find Sensors of Network | SensorController | Integration  | WB/ Statement Coverage |
| Validate Sensor MACs in Network | SensorController | Integration | BB/ Equivalence partitioning |
| Validate Sensor MACs in Network: InvalidInputError | SensorController | Integration | BB/ Boundary |

SensorRoutes integration:

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
| Get all sensors | SensorRoutes | Integration | WB/ Statement Coverage |
| Get all sensors: 401/404 errors | SensorRoutes | Integration | BB/ Exception Partitioning |
| Create sensor | SensorRoutes | Integration | WB/ Statement Coverage |
| Create sensor: 400/401/403/404/409 errors | SensorRoutes | Integration | WB/ Statement Coverage |
| Get specific sensor | SensorRoutes | Integration | WB/ statement coverage |
| Get specific sensor: 401/404 errors | SensorRoutes | Integration | BB/ Exception Partitioning |
| Update Sensor | SensorRoutes | Integration | WB/ Statement Coverage |
| Update Sensor:400/401/403/404 errors | SensorRoutes | Integration | BB/ Exception Partitioning |
| Delete Sensor | SensorRoutes | Integration | WB/ Statement Coverage |
| Delete Sensor: 401/403/404 errors | SensorRoutes | Integration | BB/ Exception Partitioning |

SensorRepository: SQLite in-memory / SensorRepository: mocked database:

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
| Get all sensors/all sensors of a gateway | SensorRepository | Unit | WB/ Statement Coverage |
| Get sensor by MAC address | SensorRepository | Unit | WB/ Statement Coverage |
| Get sensor by MAC address: NotFound | SensorRepository | Unit | BB/ Exception Partitioning |
| Create sensor | SensorRepository | Unit | WB/ Statement Coverage |
| Create sensor: ConflictError | SensorRepository | Unit | BB/ Exception Partitioning |
| Delete sensor | SensorRepository | Unit | WB/ Statement Coverage |
| Update sensor | SensorRepository | Unit | WB/ Statement Coverage |
| Update sensor: ConflictError | SensorRepository | Unit | BB/ Exception Partitioning |

GET /sensors (e2e):

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
| Get all sensors of a gateway: 0,1,N iterations | SensorController, SensorRepository, SensorRoutes | API | WB/ Loop Coverage |
| Get all sensors of a gateway: 401/404 errors | SensorController, SensorRepository, SensorRoutes | API | BB/ Exception Partitioning |
| Get a sensor by MAC address | SensorController, SensorRepository, SensorRoutes | API | WB/ Statement Coverage |
| Get a sensor by MAC address: 401/404 errors | SensorController, SensorRepository, SensorRoutes | API | BB/ Exception Partitioning |

POST /sensors (e2e):

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
| Create a sensor | SensorController, SensorRepository, SensorRoutes | API | WB/ Statement Coverage |
| Create a sensor: 400/401/403/404/409 errors | SensorController, SensorRepository, SensorRoutes | API | BB/ Exception Partitioning |

PATCH /sensors (e2e):

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
| Update a sensor | SensorController, SensorRepository, SensorRoutes | API | WB/ Statement Coverage |
| Update a sensor: 400/401/403/404/409 errors | SensorController, SensorRepository, SensorRoutes | API | BB/ Exception Partitioning |

DELETE /sensors (e2e):

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
| Delete a sensor | SensorController, SensorRepository, SensorRoutes | API | WB/ Statement Coverage |
| Create a sensor: 401/403/404 errors | SensorController, SensorRepository, SensorRoutes | API | BB/ Exception Partitioning |


Measure table:

| Test case name | Object(s) tested | Test level | Technique used |
| :------------: | :--------------: | :--------: | :------------: |
|                |                  |            |                |

Mapper Service table:

User table:

Authentication table:

# Coverage

## Coverage of FR

<Report in the following table the coverage of functional requirements and scenarios(from official requirements) >

| Functional Requirement or scenario | Test(s) |
| :--------------------------------: | :-----: |
|                FRx                 |         |
|                FRy                 |         |
|                ...                 |         |

## Coverage white box

Report here the screenshot of coverage values obtained with jest-- coverage
