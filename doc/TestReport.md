# Test Report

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

  ![Dependency Graph](/doc/images/DependencyGraph.png)

# Integration approach

  The adopted approach to test the application was a top-down one, proceeding from the top level entity, Route, and moving down to the dependency graph reaching its leaves, Repository. This approach granted as the possibility to test the overall behaviour of the system, even if the underlying modules were not fully implemented yet.
  The followed steps during the implementation of the tests are the following:

  1) Routes testing: the adopted technique is an integration one, where the database it's mocked;
  2) Controller testing: the adopted technique is an integration one;
  3) Repository testing: the adopted technique is a unit one, where the database it's mocked;
  4) Repository testing: the adopted technique is a unit one, where the database it's not mocked;
  5) Services or Utils: if the repository relies on some services or utils they were also checked through unit  testing.

  Finally, we move to and e2e test, to see if the classes work properly all together.
# Tests

## Network table:

### Network E2E:

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|      get all networks: returns empty array when no networks exist       |           NetworkRoutes, NetworkController, NetworkRepository            |     API     |         WB/ Boundary         |
|    get all networks: returns single network when one network exists     |           NetworkRoutes, NetworkController, NetworkRepository            |     API     | BB/ Equivalence Partitioning |
| get all networks: returns multiple networks when multiple network exist |           NetworkRoutes, NetworkController, NetworkRepository            |     API     | BB/ Equivalence Partitioning |
|                             authentication                              |                              NetworkRoutes                               |     API     |      BB/ Error Testing       |
|                      allows access to viewer role                       |                              NetworkRoutes                               |     API     |  BB/ Authorization Testing   |
|                           get network by code                           |           NetworkRoutes, NetworkController, NetworkRepository            |     API     | BB/ Equivalence Partitioning |
|                 get network by code: 404 NotFoundError                  |           NetworkRoutes, NetworkController, NetworkRepository            |     API     |      BB/ Error Testing       |
|                         requires authentication                         |                              NetworkRoutes                               |     API     |  BB/ Authorization Testing   |
|                             create network                              |           NetworkRoutes, NetworkController, NetworkRepository            |     API     | BB/ Equivalence Partitioning |
|                    create network: 409 ConflictError                    |           NetworkRoutes, NetworkController, NetworkRepository            |     API     |      BB/ Error Testing       |
|                     allows access to operator role                      |                              NetworkRoutes                               |     API     |  BB/ Authorization Testing   |
|                      denies access to viewer role                       |                              NetworkRoutes                               |     API     |  BB/ Authorization Testing   |
|                           update network name                           |           NetworkRoutes, NetworkController, NetworkRepository            |     API     | BB/ Equivalence Partitioning |
|                          updates network code                           |           NetworkRoutes, NetworkController, NetworkRepository            |     API     | BB/ Equivalence Partitioning |
|                    update network: 404 NotFoundError                    |           NetworkRoutes, NetworkController, NetworkRepository            |     API     |      BB/ Error Testing       |
|                    update network: 409 ConflictError                    |           NetworkRoutes, NetworkController, NetworkRepository            |     API     |      BB/ Error Testing       |
|                             delete network                              |           NetworkRoutes, NetworkController, NetworkRepository            |     API     | BB/ Equivalence Partitioning |
|                    delete network: 404 NotFoundError                    |           NetworkRoutes, NetworkController, NetworkRepository            |     API     |      BB/ Error Testing       |
|                    delete network: cascades deletion                    |           NetworkRoutes, NetworkController, NetworkRepository            |     API     |      WB/ Data Integrity      |

### NetworkRoutes Integration:

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                            get all networks                             |                     NetworkRoutes, NetworkController                     | Integration | BB/ Equivalence Partitioning |
|                           get network by code                           |                     NetworkRoutes, NetworkController                     | Integration | BB/ Equivalence Partitioning |
|                 get network by code: 404 NotFoundError                  |                     NetworkRoutes, NetworkController                     | Integration |      BB/ Error Testing       |
|                            create a network                             |                     NetworkRoutes, NetworkController                     | Integration | BB/ Equivalence Partitioning |
|                    create network: 409 ConflictError                    |                     NetworkRoutes, NetworkController                     | Integration |      BB/ Error Testing       |
|                 create a network: 401 UnauthorizedError                 |                              NetworkRoutes                               | Integration |      BB/ Error Testing       |
|              create a network: 403 InsufficientRightsError              |                              NetworkRoutes                               | Integration |      BB/ Error Testing       |
|                 create network: 500 InternalServerError                 |                              NetworkRoutes                               | Integration |      BB/ Error Testing       |
|                            update a network                             |                     NetworkRoutes, NetworkController                     | Integration | BB/ Equivalence Partitioning |
|                 update a network: 401 UnauthorizedError                 |                              NetworkRoutes                               | Integration |      BB/ Error Testing       |
|              update a network: 403 InsufficientRightsError              |                              NetworkRoutes                               | Integration |      BB/ Error Testing       |
|                 update network: 500 InternalServerError                 |                              NetworkRoutes                               | Integration |      BB/ Error Testing       |
|                            delete a network                             |                     NetworkRoutes, NetworkController                     | Integration | BB/ Equivalence Partitioning |
|                 delete a network: 401 UnauthorizedError                 |                              NetworkRoutes                               | Integration |      BB/ Error Testing       |
|              delete a network: 403 InsufficientRightsError              |                              NetworkRoutes                               | Integration |      BB/ Error Testing       |
|                 delete network: 500 InternalServerError                 |                              NetworkRoutes                               | Integration |      BB/ Error Testing       |
|               Possible edge case: no authorization header               |                              NetworkRoutes                               | Integration |      BB/ Error Testing       |

### Network Controller Integration:

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                            get all networks                             |                   NetworkController, NetworkRepository                   | Integration | BB/ Equivalence Partitioning |
|                           get network by code                           |                   NetworkController, NetworkRepository                   | Integration | BB/ Equivalence Partitioning |
|                 get network by code: 404 NotFoundError                  |                   NetworkController, NetworkRepository                   | Integration |      BB/ Error Testing       |
|                             create network                              |                   NetworkController, NetworkRepository                   | Integration | BB/ Equivalence Partitioning |
|                    create network: 409 ConflictError                    |                   NetworkController, NetworkRepository                   | Integration |      BB/ Error Testing       |
|                             update network                              |                   NetworkController, NetworkRepository                   | Integration | BB/ Equivalence Partitioning |
|                    update network: 404 NotFoundError                    |                   NetworkController, NetworkRepository                   | Integration |      BB/ Error Testing       |
|                    update network: 409 ConflictError                    |                   NetworkController, NetworkRepository                   | Integration |      BB/ Error Testing       |
|                             delete network                              |                   NetworkController, NetworkRepository                   | Integration | BB/ Equivalence Partitioning |
|                    delete network: 404 NotFoundError                    |                   NetworkController, NetworkRepository                   | Integration |      BB/ Error Testing       |

### NetworkRepository: mocked database

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                          returns all networks                           |                            NetworkRepository                             |    Unit     |    WB/ Statement Coverage    |
|                        returns network if found                         |                            NetworkRepository                             |    Unit     |    WB/ Statement Coverage    |
|                      throws not found if not found                      |                            NetworkRepository                             |    Unit     |  BB/ Exception Coverage      |
|                     get network by code: not found                      |                            NetworkRepository                             |    Unit     |      BB/ Error Testing       |
|                    throws NotFoundError if not found                    |                            NetworkRepository                             |    Unit     |  BB/ Exception Coverage      |
|                       returns network when found                        |                            NetworkRepository                             |    Unit     |    WB/ Statement Coverage    |
|                    creates a network if no conflict                     |                            NetworkRepository                             |    Unit     |    WB/ Statement Coverage    |
|                     throws conflict if code exists                      |                            NetworkRepository                             |    Unit     |  BB/ Exception Coverage      |
|                             create network                              |                            NetworkRepository                             |    Unit     | BB/ Equivalence Partitioning |
|                        create network: conflict                         |                            NetworkRepository                             |    Unit     |      BB/ Error Testing       |
|                   throws ConflictError if code exists                   |                            NetworkRepository                             |    Unit     |  BB/ Exception Coverage      |
|              creates network successfully when no conflict              |                            NetworkRepository                             |    Unit     |    WB/ Statement Coverage    |
|          updates and returns network if found and no conflict           |                            NetworkRepository                             |    Unit     |    WB/ Statement Coverage    |
|               throws not found if network does not exist                |                            NetworkRepository                             |    Unit     |  BB/ Exception Coverage      |
|                 throws conflict if code already exists                  |                            NetworkRepository                             |    Unit     |  BB/ Exception Coverage      |
|                             update network                              |                            NetworkRepository                             |    Unit     | BB/ Equivalence Partitioning |
|                        update network: not found                        |                            NetworkRepository                             |    Unit     |      BB/ Error Testing       |
|                        update network: conflict                         |                            NetworkRepository                             |    Unit     |      BB/ Error Testing       |
|             throws NotFoundError if network does not exist              |                            NetworkRepository                             |    Unit     |  BB/ Exception Coverage      |
|      throws ConflictError if new code already exists (real logic)       |                            NetworkRepository                             |    Unit     |  BB/ Exception Coverage      |
|             updates network successfully when no conflicts              |                            NetworkRepository                             |    Unit     |    WB/ Statement Coverage    |
|    updates network code successfully when new code doesn't conflict     |                            NetworkRepository                             |    Unit     |    WB/ Statement Coverage    |
|                        update network: same code                        |                            NetworkRepository                             |    Unit     |         WB/ Boundary         |
|                      removes the network if found                       |                            NetworkRepository                             |    Unit     |    WB/ Statement Coverage    |
|                           throws if not found                           |                            NetworkRepository                             |    Unit     |  BB/ Exception Coverage      |
|                             delete network                              |                            NetworkRepository                             |    Unit     | BB/ Equivalence Partitioning |
|                        delete network: not found                        |                            NetworkRepository                             |    Unit     |      BB/ Error Testing       |
|       throws NotFoundError if network does not exist (real logic)       |                            NetworkRepository                             |    Unit     |  BB/ Exception Coverage      |
|                 deletes network successfully when found                 |                            NetworkRepository                             |    Unit     |    WB/ Statement Coverage    |

### NetworkRepository: SQLite in-memory

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                 delete network: verify cascade deletion                 |                            NetworkRepository                             |    Unit     |      WB/ Data Integrity      |
|              create network: code with special characters               |                            NetworkRepository                             |    Unit     |         WB/ Boundary         |
## Gateway table:
### Gateway E2E:

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                     get all gateways: many gateways                     |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |      WB/ Loop Coverage       |
|                      get all gateways: one gateway                      |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |      WB/ Loop Coverage       |
|                      get all gateways: empty list                       |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |      WB/ Loop Coverage       |
|                     get all gateways: unauthorized                      |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                   get all gateways: network not found                   |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                         get a specific gateway                          |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |    WB/ Statement Coverage    |
|         get a specific gateway: one gateway inside the network          |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |         WB/ Boundary         |
|                get a specific gateway: gateway not found                |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                  get a specific gateway: unauthorized                   |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                get a specific gateway: network not found                |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                          create a new gateway                           |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |    WB/ Statement Coverage    |
|                  create a gateway: insufficient rights                  |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                    create a gateway: conflict error                     |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                     create a gateway: unauthorized                      |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                   create a gateway: network not found                   |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                     create a gateway: invalid input                     |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|     create a gateway: invalid input, missing a property macAddress      |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |         BB/ Boundary         |
|     create a gateway: invalid input, missing a property description     |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |         BB/ Boundary         |
|                            update a gateway                             |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |    WB/ Statement Coverage    |
|              update a gateway: missing property macAddress              |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |         BB/ Boundary         |
|                 update a gateway: missing property name                 |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |         BB/ Boundary         |
|                     update a gateway:conflict error                     |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                     update a gateway: unauthorized                      |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                  update a gateway:insufficient rights                   |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                     update a gateway: invalid input                     |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                   update a gateway: network not found                   |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                   update a gateway: gateway not found                   |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                            delete a gateway                             |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |    WB/ Statement Coverage    |
|                     delete a gateway: unauthorized                      |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                  delete a gateway: insufficient rights                  |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
|                   delete a gateway: network not found                   |           GatewayRoutes, GatewayController, GatewayRepository            |     API     |  BB/ Exception Partitioning  |
### GatewayRoutes Integration:

|            Test case name            |                             Object(s) tested                             | Test level  |        Technique used        |
|:------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|        get all gateways: 200         |                              GatewayRoutes                               | Integration |    WB/ Statement Coverage    |
|        get all gateways: 401         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        get all gateways: 404         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
| get a gateway by its macAddress: 200 |                              GatewayRoutes                               | Integration |    WB/ Statement Coverage    |
| get a gateway by its macAddress: 401 |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
| get a gateway by its macAddress: 404 |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        delete a gateway: 204         |                              GatewayRoutes                               | Integration |    WB/ Statement Coverage    |
|        delete a gateway: 401         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        delete a gateway: 403         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        delete a gateway: 404         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        update a gateway: 204         |                              GatewayRoutes                               | Integration |    WB/ Statement Coverage    |
|        update a gateway: 400         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        update a gateway: 401         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        update a gateway: 404         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        create a gateway: 201         |                              GatewayRoutes                               | Integration |    WB/ Statement Coverage    |
|        create a gateway: 400         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|  create a gateway: 400, empty body   |                              GatewayRoutes                               | Integration |         BB/ Boundary         |
|        create a gateway: 401         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        create a gateway: 403         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        create a gateway: 404         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
|        create a gateway: 409         |                              GatewayRoutes                               | Integration |  BB/ Exception Partitioning  |
### GatewayController Integration:

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                         getGatewayByMacAddress                          |                            GatewayController                             | Integration |    WB/ Statement Coverage    |
|                getGatewayByMacAddress: network not found                |                            GatewayController                             | Integration |  BB/ Exception Partitioning  |
|                             getAllGateways                              |                            GatewayController                             | Integration |    WB/ Statement Coverage    |
|                    getAllGateways: network not found                    |                            GatewayController                             | Integration |  BB/ Exception Partitioning  |
|                       getAllGateways: empty list                        |                            GatewayController                             | Integration |         BB/ Boundary         |
|                             delete gateway                              |                            GatewayController                             | Integration |    WB/ Statement Coverage    |
|                    delete gateway: network not found                    |                            GatewayController                             | Integration |  BB/ Exception Partitioning  |
|                   delete gateway: macAddress invalid                    |                            GatewayController                             | Integration |  BB/ Exception Partitioning  |
### GatewayRepository: mocked database

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                find many gateways by networkCode, mocked                |                            GatewayRepository                             |    Unit     |    WB/ Statement Coverage    |
|      find many gateways by networkCode, network not found, mocked       |                            GatewayRepository                             |    Unit     |  BB/ Exception Partitioning  |
|                  find a gateways by macAddress, mocked                  |                            GatewayRepository                             |    Unit     |    WB/ Statement Coverage    |
|         find a gateway by macAddress, network not found, mocked         |                            GatewayRepository                             |    Unit     |  BB/ Exception Partitioning  |
|         find a gateway by macAddress, gateway not found, mocked         |                            GatewayRepository                             |    Unit     |  BB/ Exception Partitioning  |
|           find a gateway by macAddress, invalid input ,mocked           |                            GatewayRepository                             |    Unit     |  BB/ Exception Partitioning  |
|                        update a gateway, mocked                         |                            GatewayRepository                             |    Unit     |    WB/ Statement Coverage    |
|               update a gateway, network not found, mocked               |                            GatewayRepository                             |    Unit     |  BB/ Exception Partitioning  |
|               update a gateway, gateway not found, mocked               |                            GatewayRepository                             |    Unit     |  BB/ Exception Partitioning  |
|                 update a gateway, invalid input, mocked                 |                            GatewayRepository                             |    Unit     |  BB/ Exception Partitioning  |
|                        create a gateway, mocked                         |                            GatewayRepository                             |    Unit     |    WB/ Statement Coverage    |
|                   create a gateway, conflict, mocked                    |                            GatewayRepository                             |    Unit     |  BB/ Exception Partitioning  |
|                   create a gateway, conflict, mocked                    |                            GatewayRepository                             |    Unit     |  BB/ Exception Partitioning  |
### GatewayRepository: SQLite in-memory

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                            create a gateway                             |                            GatewayRepository                             |    Unit     |    WB/ Statement Coverage    |
|                            get all gateways                             |                            GatewayRepository                             |    Unit     |    WB/ Statement Coverage    |
|                         get a specific gateway                          |                            GatewayRepository                             |    Unit     |    WB/ Statement Coverage    |
|                            delete a gateway                             |                            GatewayRepository                             |    Unit     |    WB/ Statement Coverage    |
|                            update a gateway                             |                            GatewayRepository                             |    Unit     |    WB/ Statement Coverage    |
## Sensor table:
### Sensor E2E:

|                 Test case name                 |                             Object(s) tested                             | Test level  |        Technique used        |
|:----------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
| Get all sensors of a gateway: 0,1,N iterations |             SensorController, SensorRepository, SensorRoutes             |     API     |      WB/ Loop Coverage       |
|  Get all sensors of a gateway: 401/404 errors  |             SensorController, SensorRepository, SensorRoutes             |     API     |  BB/ Exception Partitioning  |
|          Get a sensor by MAC address           |             SensorController, SensorRepository, SensorRoutes             |     API     |    WB/ Statement Coverage    |
|  Get a sensor by MAC address: 401/404 errors   |             SensorController, SensorRepository, SensorRoutes             |     API     |  BB/ Exception Partitioning  |
|                Create a sensor                 |             SensorController, SensorRepository, SensorRoutes             |     API     |    WB/ Statement Coverage    |
|  Create a sensor: 400/401/403/404/409 errors   |             SensorController, SensorRepository, SensorRoutes             |     API     |  BB/ Exception Partitioning  |
|                Update a sensor                 |             SensorController, SensorRepository, SensorRoutes             |     API     |    WB/ Statement Coverage    |
|  Update a sensor: 400/401/403/404/409 errors   |             SensorController, SensorRepository, SensorRoutes             |     API     |  BB/ Exception Partitioning  |
|                Delete a sensor                 |             SensorController, SensorRepository, SensorRoutes             |     API     |    WB/ Statement Coverage    |
|      Delete a sensor: 401/403/404 errors       |             SensorController, SensorRepository, SensorRoutes             |     API     |  BB/ Exception Partitioning  |
### SensorRoutes Integration:

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                             Get all sensors                             |                               SensorRoutes                               | Integration |    WB/ Statement Coverage    |
|                     Get all sensors: 401/404 errors                     |                               SensorRoutes                               | Integration |  BB/ Exception Partitioning  |
|                              Create sensor                              |                               SensorRoutes                               | Integration |    WB/ Statement Coverage    |
|                Create sensor: 400/401/403/404/409 errors                |                               SensorRoutes                               | Integration |    WB/ Statement Coverage    |
|                           Get specific sensor                           |                               SensorRoutes                               | Integration |    WB/ statement coverage    |
|                   Get specific sensor: 401/404 errors                   |                               SensorRoutes                               | Integration |  BB/ Exception Partitioning  |
|                              Update Sensor                              |                               SensorRoutes                               | Integration |    WB/ Statement Coverage    |
|                  Update Sensor:400/401/403/404 errors                   |                               SensorRoutes                               | Integration |  BB/ Exception Partitioning  |
|                              Delete Sensor                              |                               SensorRoutes                               | Integration |    WB/ Statement Coverage    |
|                    Delete Sensor: 401/403/404 errors                    |                               SensorRoutes                               | Integration |  BB/ Exception Partitioning  |
### SensorController Integration:

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                             Get all sensors                             |                             SensorController                             | Integration |    WB/ Statement Coverage    |
|               Get all sensors: network/gateway not found                |                             SensorController                             | Integration |  BB/ Exception Partitioning  |
|                               Get sensor                                |                             SensorController                             | Integration | BB/ Equivalence Partitioning |
|              Get sensor: sensor/gateway/network not found               |                             SensorController                             | Integration |    Exception Partitioning    |
|                         Find Sensors of Network                         |                             SensorController                             | Integration |    WB/ Statement Coverage    |
|                     Validate Sensor MACs in Network                     |                             SensorController                             | Integration | BB/ Equivalence partitioning |

### SensorRepository: mocked database and SQLite

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                Get all sensors/all sensors of a gateway                 |                             SensorRepository                             |    Unit     |    WB/ Statement Coverage    |
|                        Get sensor by MAC address                        |                             SensorRepository                             |    Unit     |    WB/ Statement Coverage    |
|                   Get sensor by MAC address: NotFound                   |                             SensorRepository                             |    Unit     |  BB/ Exception Partitioning  |
|                              Create sensor                              |                             SensorRepository                             |    Unit     |    WB/ Statement Coverage    |
|                      Create sensor: ConflictError                       |                             SensorRepository                             |    Unit     |  BB/ Exception Partitioning  |
|                              Delete sensor                              |                             SensorRepository                             |    Unit     |    WB/ Statement Coverage    |
|                              Update sensor                              |                             SensorRepository                             |    Unit     |    WB/ Statement Coverage    |
|                      Update sensor: ConflictError                       |                             SensorRepository                             |    Unit     |  BB/ Exception Partitioning  |
## Measurement table:

### Measurement E2E:

**POST /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements (E2E):**

|                   Test case name                    |                               Object(s) tested                               | Test level |        Technique used        |
|:---------------------------------------------------:|:----------------------------------------------------------------------------:|:----------:|:----------------------------:|
|  should create measurements successfully as admin   | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     |    WB/ Statement Coverage    |
| should create measurements successfully as operator | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     | BB/ Equivalence Partitioning |
|  should reject measurements from viewer user (403)  |                        MeasurementRoutes, AuthService                        |    API     |  BB/ Authorization Testing   |
|      should reject unauthorized requests (401)      |                        MeasurementRoutes, AuthService                        |    API     |  BB/ Authorization Testing   |
|          should validate measurement data           |                   MeasurementRoutes, MeasurementController                   |    API     |      BB/ Error Testing       |
|           should handle future timestamps           |                   MeasurementRoutes, MeasurementController                   |    API     |         BB/ Boundary         |

**GET /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements (E2E):**

|              Test case name               |                               Object(s) tested                               | Test level |        Technique used        |
|:-----------------------------------------:|:----------------------------------------------------------------------------:|:----------:|:----------------------------:|
| should retrieve measurements successfully | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     |    WB/ Statement Coverage    |
| should filter measurements by date range  | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     | BB/ Equivalence Partitioning |
|  should handle non-existent sensor (404)  |            MeasurementRoutes, AuthService, MeasurementController             |    API     |      BB/ Error Testing       |

**GET /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/stats (E2E):**

|                 Test case name                 |                               Object(s) tested                               | Test level |        Technique used        |
|:----------------------------------------------:|:----------------------------------------------------------------------------:|:----------:|:----------------------------:|
| should retrieve sensor statistics successfully | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     |    WB/ Statement Coverage    |
|     should filter statistics by date range     | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     | BB/ Equivalence Partitioning |
|    should handle non-existent sensor (404)     |            MeasurementRoutes, AuthService, MeasurementController             |    API     |      BB/ Error Testing       |

**GET /api/v1/networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/outliers (E2E):**

|                Test case name                |                               Object(s) tested                               | Test level |     Technique used     |
|:--------------------------------------------:|:----------------------------------------------------------------------------:|:----------:|:----------------------:|
| should retrieve sensor outliers successfully | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     | WB/ Statement Coverage |
|   should handle non-existent sensor (404)    |            MeasurementRoutes, AuthService, MeasurementController             |    API     |   BB/ Error Testing    |

**GET /api/v1/networks/:networkCode/measurements (E2E):**

|                    Test case name                    |                               Object(s) tested                               | Test level |        Technique used        |
|:----------------------------------------------------:|:----------------------------------------------------------------------------:|:----------:|:----------------------------:|
| should retrieve network measurements for all sensors | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     |    WB/ Statement Coverage    |
|        should filter by sensor MAC addresses         | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     | BB/ Equivalence Partitioning |
|             should filter by date range              | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     | BB/ Equivalence Partitioning |
|      should return 404 for non-existent network      |            MeasurementRoutes, AuthService, MeasurementController             |    API     |      BB/ Error Testing       |

**GET /api/v1/networks/:networkCode/stats (E2E):**

|                   Test case name                   |                               Object(s) tested                               | Test level |     Technique used     |
|:--------------------------------------------------:|:----------------------------------------------------------------------------:|:----------:|:----------------------:|
| should retrieve network statistics for all sensors | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     | WB/ Statement Coverage |
|     should return 404 for non-existent network     |            MeasurementRoutes, AuthService, MeasurementController             |    API     |   BB/ Error Testing    |

**GET /api/v1/networks/:networkCode/outliers (E2E):**

|                  Test case name                  |                               Object(s) tested                               | Test level |     Technique used     |
|:------------------------------------------------:|:----------------------------------------------------------------------------:|:----------:|:----------------------:|
| should retrieve network outliers for all sensors | MeasurementRoutes, AuthService, MeasurementController, MeasurementRepository |    API     | WB/ Statement Coverage |
|    should return 404 for non-existent network    |            MeasurementRoutes, AuthService, MeasurementController             |    API     |   BB/ Error Testing    |

**Authentication and Authorization (E2E):**

|                        Test case name                        |        Object(s) tested        | Test level |      Technique used       |
|:------------------------------------------------------------:|:------------------------------:|:----------:|:-------------------------:|
| should reject requests without authentication where required | MeasurementRoutes, AuthService |    API     | BB/ Authorization Testing |
|          should reject requests with invalid token           | MeasurementRoutes, AuthService |    API     | BB/ Authorization Testing |
|                 should reject expired tokens                 | MeasurementRoutes, AuthService |    API     | BB/ Authorization Testing |

### MeasurementRoutes Integration:

|                        Test case name                         |                   Object(s) tested                    | Test level  |        Technique used        |
|:-------------------------------------------------------------:|:-----------------------------------------------------:|:-----------:|:----------------------------:|
|    should create measurements successfully for admin user     | MeasurementRoutes, AuthService, MeasurementController | Integration |    WB/ Statement Coverage    |
|   should create measurements successfully for operator user   | MeasurementRoutes, AuthService, MeasurementController | Integration | BB/ Equivalence Partitioning |
|            should return 401 for unauthorized user            |            MeasurementRoutes, AuthService             | Integration |      BB/ Error Testing       |
| should return 403 for insufficient rights (e.g., viewer user) |            MeasurementRoutes, AuthService             | Integration |      BB/ Error Testing       |
|           should retrieve measurements successfully           | MeasurementRoutes, AuthService, MeasurementController | Integration |    WB/ Statement Coverage    |
|        should retrieve measurements with date filters         | MeasurementRoutes, AuthService, MeasurementController | Integration | BB/ Equivalence Partitioning |
|        should retrieve sensor statistics successfully         | MeasurementRoutes, AuthService, MeasurementController | Integration |    WB/ Statement Coverage    |
|      should retrieve sensor statistics with date filters      | MeasurementRoutes, AuthService, MeasurementController | Integration | BB/ Equivalence Partitioning |
|         should retrieve sensor outliers successfully          | MeasurementRoutes, AuthService, MeasurementController | Integration |    WB/ Statement Coverage    |
|          should retrieve outliers with date filters           | MeasurementRoutes, AuthService, MeasurementController | Integration | BB/ Equivalence Partitioning |
|       should retrieve network measurements successfully       | MeasurementRoutes, AuthService, MeasurementController | Integration |    WB/ Statement Coverage    |
|    should retrieve network measurements with sensor filter    | MeasurementRoutes, AuthService, MeasurementController | Integration | BB/ Equivalence Partitioning |
|     should retrieve network measurements with all filters     | MeasurementRoutes, AuthService, MeasurementController | Integration | BB/ Equivalence Partitioning |
|        should retrieve network statistics successfully        | MeasurementRoutes, AuthService, MeasurementController | Integration |    WB/ Statement Coverage    |
|     should retrieve network statistics with date filters      | MeasurementRoutes, AuthService, MeasurementController | Integration | BB/ Equivalence Partitioning |
|         should retrieve network outliers successfully         | MeasurementRoutes, AuthService, MeasurementController | Integration |    WB/ Statement Coverage    |
|         should retrieve network outliers with filters         | MeasurementRoutes, AuthService, MeasurementController | Integration | BB/ Equivalence Partitioning |
|         should handle malformed JSON in POST request          |                   MeasurementRoutes                   | Integration |      BB/ Error Testing       |
|      should return 400 for invalid date query parameters      |                   MeasurementRoutes                   | Integration |      BB/ Error Testing       |
|    should return 400 for empty sensorMacs query parameter     |                   MeasurementRoutes                   | Integration |         BB/ Boundary         |
|          should handle multiple sensor MAC addresses          |       MeasurementRoutes, MeasurementController        | Integration | BB/ Equivalence Partitioning |
|      should return measurements with proper Date objects      |       MeasurementRoutes, MeasurementController        | Integration |    WB/ Statement Coverage    |
|   should return stats with proper statistical calculations    |       MeasurementRoutes, MeasurementController        | Integration |    WB/ Statement Coverage    |
|                 should handle expired tokens                  |            MeasurementRoutes, AuthService             | Integration |      BB/ Error Testing       |
|         should handle malformed authorization headers         |            MeasurementRoutes, AuthService             | Integration |      BB/ Error Testing       |

### Measurement Controller Integration:

|                           Test case name                           |                        Object(s) tested                        | Test level  |        Technique used        |
|:------------------------------------------------------------------:|:--------------------------------------------------------------:|:-----------:|:----------------------------:|
|              should create measurements successfully               | MeasurementController, SensorController, MeasurementRepository | Integration |    WB/ Statement Coverage    |
|        should throw InvalidInputError for missing createdAt        | MeasurementController, SensorController, MeasurementRepository | Integration |      BB/ Error Testing       |
|       should throw InvalidInputError for invalid value type        | MeasurementController, SensorController, MeasurementRepository | Integration |      BB/ Error Testing       |
|                  should handle repository errors                   | MeasurementController, SensorController, MeasurementRepository | Integration |    BB/ Exception Testing     |
|              should handle sensor validation failures              | MeasurementController, SensorController, MeasurementRepository | Integration |    BB/ Exception Testing     |
|      should return measurements with statistical calculations      | MeasurementController, SensorController, MeasurementRepository | Integration |    WB/ Statement Coverage    |
|        should return empty measurements when no data exists        | MeasurementController, SensorController, MeasurementRepository | Integration |         BB/ Boundary         |
|       should skip sensor validation when gatewayMac is empty       | MeasurementController, SensorController, MeasurementRepository | Integration |         BB/ Boundary         |
|                 should handle date range filtering                 | MeasurementController, SensorController, MeasurementRepository | Integration | BB/ Equivalence Partitioning |
|             should handle repository errors gracefully             | MeasurementController, SensorController, MeasurementRepository | Integration |    BB/ Exception Testing     |
| should identify and return outliers using statistical calculations | MeasurementController, SensorController, MeasurementRepository | Integration |    WB/ Statement Coverage    |
|      should return empty measurements when no outliers exist       | MeasurementController, SensorController, MeasurementRepository | Integration |         BB/ Boundary         |
|           should handle edge case with identical values            | MeasurementController, SensorController, MeasurementRepository | Integration |         BB/ Boundary         |
|               should return statistical calculations               | MeasurementController, SensorController, MeasurementRepository | Integration |    WB/ Statement Coverage    |
|        should return zero stats when no measurements exist         | MeasurementController, SensorController, MeasurementRepository | Integration |         BB/ Boundary         |
|                  should handle single measurement                  | MeasurementController, SensorController, MeasurementRepository | Integration |         BB/ Boundary         |
|         should handle computation with rounding precision          | MeasurementController, SensorController, MeasurementRepository | Integration | BB/ Equivalence Partitioning |
|        should return stats for all valid sensors in network        | MeasurementController, SensorController, MeasurementRepository | Integration |    WB/ Statement Coverage    |
|             should handle date range for network stats             | MeasurementController, SensorController, MeasurementRepository | Integration | BB/ Equivalence Partitioning |
|          should return measurements for all valid sensors          | MeasurementController, SensorController, MeasurementRepository | Integration |    WB/ Statement Coverage    |
|      should return outlier measurements for all valid sensors      | MeasurementController, SensorController, MeasurementRepository | Integration |    WB/ Statement Coverage    |
| should properly integrate with real computeStatistics and mappers  | MeasurementController, SensorController, MeasurementRepository | Integration |    WB/ Statement Coverage    |

### Measurement Service Unit:

|                                Test case name                                | Object(s) tested  | Test level |        Technique used        |
|:----------------------------------------------------------------------------:|:-----------------:|:----------:|:----------------------------:|
|            should compute correct statistics for a simple dataset            | computeStatistics |    Unit    |    WB/ Statement Coverage    |
|                         should handle a single value                         | computeStatistics |    Unit    |         BB/ Boundary         |
|                        should handle identical values                        | computeStatistics |    Unit    | BB/ Equivalence Partitioning |
|                        should handle negative values                         | computeStatistics |    Unit    | BB/ Equivalence Partitioning |
|                         should handle decimal values                         | computeStatistics |    Unit    | BB/ Equivalence Partitioning |
| should round to 2 decimal places by default when round parameter is provided | computeStatistics |    Unit    |    WB/ Statement Coverage    |
|              should round to specified number of decimal places              | computeStatistics |    Unit    | BB/ Equivalence Partitioning |
|                 should round to 0 decimal places (integers)                  | computeStatistics |    Unit    |         BB/ Boundary         |
|            should not round when round parameter is not provided             | computeStatistics |    Unit    |    WB/ Statement Coverage    |
|              should not round when round parameter is undefined              | computeStatistics |    Unit    |         BB/ Boundary         |
|                       should handle very large numbers                       | computeStatistics |    Unit    |         BB/ Boundary         |
|                       should handle very small numbers                       | computeStatistics |    Unit    |         BB/ Boundary         |
|               should handle mixed positive and negative values               | computeStatistics |    Unit    | BB/ Equivalence Partitioning |
|               should return an object with correct properties                | computeStatistics |    Unit    |    WB/ Statement Coverage    |
|                   should return numbers for all properties                   | computeStatistics |    Unit    |    WB/ Statement Coverage    |
|                       should calculate mean correctly                        | computeStatistics |    Unit    |    WB/ Statement Coverage    |
|          should calculate variance correctly (population variance)           | computeStatistics |    Unit    |    WB/ Statement Coverage    |
|           should calculate thresholds using 2 standard deviations            | computeStatistics |    Unit    |    WB/ Statement Coverage    |

### MeasurementRepository: mocked database

|                        Test case name                        |   Object(s) tested    | Test level |        Technique used        |
|:------------------------------------------------------------:|:---------------------:|:----------:|:----------------------------:|
|                      create measurement                      | MeasurementRepository |    Unit    |    WB/ Statement Coverage    |
|      get measurements by sensor mac: no dates provided       | MeasurementRepository |    Unit    |    WB/ Statement Coverage    |
|     get measurements by sensor mac: start date provided      | MeasurementRepository |    Unit    | BB/ Equivalence Partitioning |
|      get measurements by sensor mac: end date provided       | MeasurementRepository |    Unit    | BB/ Equivalence Partitioning |
| get measurements by sensor mac: start and end dates provided | MeasurementRepository |    Unit    | BB/ Equivalence Partitioning |
|    get measurements by sensor mac: no measurements found     | MeasurementRepository |    Unit    |         BB/ Boundary         |

### MeasurementRepository: SQLite in-memory

|                      Test case name                      |   Object(s) tested    | Test level |        Technique used        |
|:--------------------------------------------------------:|:---------------------:|:----------:|:----------------------------:|
|                    create measurement                    | MeasurementRepository |    Unit    |    WB/ Statement Coverage    |
| get measurements by sensor mac: with start and end dates | MeasurementRepository |    Unit    | BB/ Equivalence Partitioning |
|   get measurements by sensor mac: start date provided    | MeasurementRepository |    Unit    | BB/ Equivalence Partitioning |
|    get measurements by sensor mac: end date provided     | MeasurementRepository |    Unit    | BB/ Equivalence Partitioning |
|     get measurements by sensor mac: no date provided     | MeasurementRepository |    Unit    |    WB/ Statement Coverage    |
|  get measurements by sensor mac: no measurements found   | MeasurementRepository |    Unit    |         BB/ Boundary         |

## User table:

### User E2E:

|        Test case name         |                      Object(s) tested                      | Test level |      Technique used       |
|:-----------------------------:|:----------------------------------------------------------:|:----------:|:-------------------------:|
|         get all users         | UserRoutes, UserController, UserRepository, authMiddleware |    API     |  WB/ Statement Coverage   |
| get all users: invalid rights |          UserRoutes, authMiddleware, authService           |    API     | BB/ Authorization Testing |
|  get all users: unauthorized  |          UserRoutes, authMiddleware, authService           |    API     | BB/ Authorization Testing |

## User Controller:

|                     Test case name                     |                     Object(s) tested                      | Test level |       Technique used       |
|:------------------------------------------------------:|:---------------------------------------------------------:|:----------:|:--------------------------:|
|            getAllUsers - returns all users             | UserController.getAllUsers, UserRepository, mapperService |    Unit    |   WB/ Statement Coverage   |
|            getUser - returns specific user             |   UserController.getUser, UserRepository, mapperService   |    Unit    |   WB/ Statement Coverage   |
|                getUser - user not found                |          UserController.getUser, UserRepository           |    Unit    | BB/ Exception Partitioning |
|            createUser - successful creation            |         UserController.createUser, UserRepository         |    Unit    |   WB/ Statement Coverage   |
|         createUser - invalid username (empty)          |                 UserController.createUser                 |    Unit    |        BB/ Boundary        |
| createUser - invalid username (less than 1 character)  |                 UserController.createUser                 |    Unit    |        BB/ Boundary        |
|         createUser - invalid password (empty)          |                 UserController.createUser                 |    Unit    |        BB/ Boundary        |
| createUser - invalid password (less than 5 characters) |                 UserController.createUser                 |    Unit    |        BB/ Boundary        |
|         createUser - repository conflict error         |         UserController.createUser, UserRepository         |    Unit    | BB/ Exception Partitioning |
|            deleteUser - successful deletion            |         UserController.deleteUser, UserRepository         |    Unit    |   WB/ Statement Coverage   |
|              deleteUser - user not found               |         UserController.deleteUser, UserRepository         |    Unit    | BB/ Exception Partitioning |

## User Routes:

|                  Test case name                   |            Object(s) tested             | Test level  |       Technique used       |
|:-------------------------------------------------:|:---------------------------------------:|:-----------:|:--------------------------:|
|                   get all users                   | UserRoutes, authService, userController | Integration |   WB/ Statement Coverage   |
|       get all users: 401 UnauthorizedError        |         UserRoutes, authService         | Integration | BB/ Exception Partitioning |
|    get all users: 403 InsufficientRightsError     |         UserRoutes, authService         | Integration | BB/ Authorization Testing  |
|           get all users: error handler            |       UserRoutes, userController        | Integration | BB/ Exception Partitioning |
|                    create user                    | UserRoutes, authService, userController | Integration |   WB/ Statement Coverage   |
|        create user: 401 UnauthorizedError         |         UserRoutes, authService         | Integration | BB/ Exception Partitioning |
|     create user: 403 InsufficientRightsError      |         UserRoutes, authService         | Integration | BB/ Authorization Testing  |
|     create user: 409 username already in use      | UserRoutes, authService, userController | Integration | BB/ Exception Partitioning |
|               get user by username                | UserRoutes, authService, userController | Integration |   WB/ Statement Coverage   |
|    get user by username: 401 UnauthorizedError    |         UserRoutes, authService         | Integration | BB/ Exception Partitioning |
| get user by username: 403 InsufficientRightsError |         UserRoutes, authService         | Integration | BB/ Authorization Testing  |
|     get user by username: 404 User not found      | UserRoutes, authService, userController | Integration | BB/ Exception Partitioning |
|                    delete user                    | UserRoutes, authService, userController | Integration |   WB/ Statement Coverage   |
|        delete user: 401 UnauthorizedError         |         UserRoutes, authService         | Integration | BB/ Exception Partitioning |
|     delete user: 403 InsufficientRightsError      |         UserRoutes, authService         | Integration | BB/ Authorization Testing  |
|          delete user: 404 User not found          | UserRoutes, authService, userController | Integration | BB/ Exception Partitioning |

### User Repository: mocked database

|          Test case name          | Object(s) tested | Test level |       Technique used       |
|:--------------------------------:|:----------------:|:----------:|:--------------------------:|
|           create user            |  UserRepository  |    Unit    |   WB/ Statement Coverage   |
|      create user: conflict       |  UserRepository  |    Unit    | BB/ Exception Partitioning |
|      find user by username       |  UserRepository  |    Unit    |   WB/ Statement Coverage   |
| find user by username: not found |  UserRepository  |    Unit    | BB/ Exception Partitioning |
|           delete user            |  UserRepository  |    Unit    |   WB/ Statement Coverage   |

### User Repository: SQLite in-memory

|          Test case name          | Object(s) tested | Test level |       Technique used       |
|:--------------------------------:|:----------------:|:----------:|:--------------------------:|
|           create user            |  UserRepository  |    Unit    |   WB/ Statement Coverage   |
| find user by username: not found |  UserRepository  |    Unit    | BB/ Exception Partitioning |
|      create user: conflict       |  UserRepository  |    Unit    | BB/ Exception Partitioning |
## Error Service table:
### Error Service unit:

|                             Test case name                              |                             Object(s) tested                             | Test level  |        Technique used        |
|:-----------------------------------------------------------------------:|:------------------------------------------------------------------------:|:-----------:|:----------------------------:|
|                 Create app error: internal server error                 |                               errorService                               |    Unit     |    WB/ Statement Coverage    |
|                     Create app error: Invalid input                     |                               errorService                               |    Unit     |    WB/ Statement Coverage    |
## Mapper Service table:

### Mapper Service Unit:

|                  Test case name                   |         Object(s) tested         | Test level |        Technique used        |
|:-------------------------------------------------:|:--------------------------------:|:----------:|:----------------------------:|
|                gatewayFromDAOtoDTO                | mapperService.mapGatewayDAOToDTO |    Unit    |    WB/ Statement Coverage    |
|           create a DTO with all fields            |  mapperService.createNetworkDTO  |    Unit    | BB/ Equivalence Partitioning |
|          omit undefined optional fields           |  mapperService.createNetworkDTO  |    Unit    |         BB/ Boundary         |
|   should map a NetworkDAO with gateways to DTO    | mapperService.mapNetworkDAOToDTO |    Unit    |    WB/ Statement Coverage    |
|     map a NetworkDAO without optional fields      | mapperService.mapNetworkDAOToDTO |    Unit    |         BB/ Boundary         |
| map a NetworkDAO with gateways and sensors to DTO | mapperService.mapNetworkDAOToDTO |    Unit    |    WB/ Statement Coverage    |
|                gatewayFromDAOtoDTO                |          mapperService           |    Unit    |    WB/ Statement Coverage    |


## Authentication table:

### Authentication Service Unit:

|                        Test case name                        |             Object(s) tested             | Test level |       Technique used       |
|:------------------------------------------------------------:|:----------------------------------------:|:----------:|:--------------------------:|
|                        Generate token                        |        authService.generateToken         |    Unit    |   WB/ Statement Coverage   |
|                  Process token - valid user                  | authService.processToken, UserRepository |    Unit    |   WB/ Statement Coverage   |
|                Process token - user not found                | authService.processToken, UserRepository |    Unit    | BB/ Exception Partitioning |
|             Process token - insufficient rights              | authService.processToken, UserRepository |    Unit    | BB/ Authorization Testing  |
|    Process token - verify token returns UnauthorizedError    |         authService.processToken         |    Unit    | BB/ Exception Partitioning |
| Process token - extractBearerToken returns UnauthorizedError |         authService.processToken         |    Unit    |     BB/ Error Testing      |
|      Process token - allowedRoles default (not passed)       | authService.processToken, UserRepository |    Unit    |        BB/ Boundary        |
|          ProcessToken - verifyToken throws AppError          |         authService.processToken         |    Unit    | BB/ Exception Partitioning |

### Authentication Routes Integration:

|            Test case name             |               Object(s) tested                | Test level  |       Technique used       |
|:-------------------------------------:|:---------------------------------------------:|:-----------:|:--------------------------:|
|      POST /api/v1/auth - success      | AuthenticationRoutes, authController.getToken | Integration |   WB/ Statement Coverage   |
| POST /api/v1/auth - UnauthorizedError | AuthenticationRoutes, authController.getToken | Integration | BB/ Exception Partitioning |
|  POST /api/v1/auth - User not found   | AuthenticationRoutes, authController.getToken | Integration | BB/ Exception Partitioning |

### Authentication E2E:

|           Test case name           |                         Object(s) tested                          | Test level |     Technique used     |
|:----------------------------------:|:-----------------------------------------------------------------:|:----------:|:----------------------:|
|           Generate token           | AuthenticationRoutes, authController, authService, UserRepository |    API     | WB/ Statement Coverage |
|    Generate token - BadRequest     |               AuthenticationRoutes, authController                |    API     |   BB/ Error Testing    |
| Generate token - UnauthorizedError | AuthenticationRoutes, authController, authService, UserRepository |    API     |   BB/ Error Testing    |
|  Generate token - User not found   | AuthenticationRoutes, authController, authService, UserRepository |    API     |   BB/ Error Testing    |

# Coverage

## Coverage of FR


| Functional Requirement or scenario | Test(s) |
|:----------------------------------:|:-------:|
|               FR 1.1               |   15    |
|               FR 2.1               |    8    |
|               FR 2.2               |   14    |
|               FR 2.3               |    9    |
|               FR 2.4               |    6    |
|               FR 3.1               |    5    |
|               FR 3.2               |   14    |
|               FR 3.3               |    7    |
|               FR 3.4               |   19    |
|               FR 3.5               |   13    |
|               FR 4.1               |   14    |
|               FR 4.2               |   19    |
|               FR 4.3               |   15    |
|               FR 4.4               |   18    |
|               FR 4.5               |   13    |
|               FR 5.1               |   11    |
|               FR 5.2               |   13    |
|               FR 5.3               |   12    |
|               FR 5.4               |   13    |
|               FR 5.5               |    9    | 
|               FR 6.1               |   10    |
|               FR 6.2               |    7    |
|               FR 6.3               |    7    |
|               FR 6.4               |   34    |
|               FR 6.5               |   19    |
|               FR 6.6               |   12    |
|               FR 6.7               |    7    |

These tests are not covering any functional requirements, but they are needed to properly cover all the project:

|  Extra tests  | Test(s) |
|:-------------:|:-------:|
| MapperService |    6    |
| ErrorService  |    2    |

More over, there are others 58 tests needed to cover all the remaining minor functions.

## Coverage white box

![Coverage](/doc/images/Coverage.png)
