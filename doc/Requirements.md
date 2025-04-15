# Requirements Document - GeoControl

Date:

Version: V1 - description of Geocontrol as described in the swagger

| Version number | Change |
| :------------: | :----: |
|                |        |

# Contents

- [Requirements Document - GeoControl](#requirements-document---geocontrol)
- [Contents](#contents)
- [Informal description](#informal-description)
- [Business model](#business-model)
- [Stakeholders](#stakeholders)
- [Context Diagram and interfaces](#context-diagram-and-interfaces)
  - [Context Diagram](#context-diagram)
  - [Interfaces](#interfaces)
- [Stories and personas](#stories-and-personas)
- [Functional and non functional requirements](#functional-and-non-functional-requirements)
  - [Functional Requirements](#functional-requirements)
  - [Non Functional Requirements](#non-functional-requirements)
- [Use case diagram and use cases](#use-case-diagram-and-use-cases)
  - [Use case diagram](#use-case-diagram)
    - [Use case 1, UC1](#use-case-1-uc1)
      - [Scenario 1.1](#scenario-11)
      - [Scenario 1.2](#scenario-12)
      - [Scenario 1.x](#scenario-1x)
    - [Use case 2, UC2](#use-case-2-uc2)
    - [Use case x, UCx](#use-case-x-ucx)
- [Glossary](#glossary)
- [System Design](#system-design)
- [Deployment Diagram](#deployment-diagram)

# Informal description

GeoControl is a software system designed for monitoring physical and environmental variables in various contexts: from hydrogeological analyses of mountain areas to the surveillance of historical buildings, and even the control of internal parameters (such as temperature or lighting) in residential or working environments.

# Business Model

Key Partners: Union of Mountain Communities of Piedmont
Key activities: gather data from different networks to get informations about the status of an area
Key Resources: Gateway, sensor, Piedmont region, maintenance staff [...]
Value Preposition: retrieve static analysis about a given area in a reliabale and secure web platform (?)
Channels: Website, Advertisment, word of mouth
Customer segments: Nieche market (Private and public entities that needs a way to continously monitor the status of an area )
Customer relationship: ticketing service
Cost structure: value driven -> installation team (internal), maintanace staff, facilities costs and netwotk
Revenue streams -> long term contract/ licensing (appalti)

# Stakeholders

|                   Stakeholder name                   |                                                                              Description                                                                              |
| :--------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|                        Admin                         |                                          It is a user that has full control of all resources, including users and networks.                                           |
|                 Advertisment System                  |                                              An external system used to advertise the web platform to private entities.                                               |
|                 Authorization System                 |                                                  An external system used to manage the accounts of the web platform.                                                  |
|                    Database host                     |                                                  An external system used to manage the database of the web platform.                                                  |
|                    Developer Team                    |                                                        A group of people in charge to develop the application.                                                        |
|                       Gateway                        | A physical device, able to connect and uniquely identified in a network, linked to one or more sensors, able to convert their analog measurment into digital signals. |
|                  Maintanance Staff                   |                                A group of people in charge of installing and repairing a set of sensors and gateways in a given zone.                                 |
|                     Measurements                     |                                                          A collection of measurements of a particular sensor                                                          |
|                       Networks                       |                           A logical container identified by a unique code, used to organize and manage multiple gateways and their sensors.                           |
|                       Operator                       |                               It is a user that has full control of networks, gateways and sensors, mainly to insert new measurements.                                |
|             Public and Private entities              |                                                        The main clients interested in using the web platform.                                                         |
|                     Sales Staff                      |                                     A group of people in charge of manage all the contracts with the pubic and private entities.                                      |
|                       Sensors                        |            A physical device uniquely identified, not able to connect to a network without a gateway, that periodically measures the physical quantities.             |
|                      Statistics                      |                                             Statistical analysis about a collection of measurements of a particular zone.                                             |
|                      Suppliers                       |                                                        External companies that provides sensors and gateways.                                                         |
|                        Viewer                        |                                                                  A user that can only consult data.                                                                   |
| Union of Mountain Communities of the Piedmont region |                                                                           The commisioner.                                                                            |
|                         Zone                         |                  A geographical area or a building of which an entity wants to monitor internal parameters (temperature) and perform some analysis.                   |

# Context Diagram and interfaces

## Context Diagram

- Admin
- Advertisment System
- Authorization System
- Database Host
- Gateway
- Networks
- Operator
- Sensor
- Viewer

- Admin
- Operator
- Viewer
- Networks
- Gateway
- Sensor
- Database Host
- Authorization System
- Advertisment System

## Interfaces

\<describe here each interface in the context diagram>

|     Actor     |    Logical Interface     | Physical Interface |
| :-----------: | :----------------------: | :----------------: |
|     Admin     | Graphical User interface |         PC         |
| Database Host |           API            |      Internet      |
|    Gateway    |      ConnectSensors      |  Serial Interface  |
|   Networks    |     ConnectGateways      |      Internet      |
|   Operator    | Graphical User interface |         PC         |
|    Sensor     |       ReadMeasure        |  Serial Interface  |
|    Viewer     | Graphical User interface |         PC         |

|     Actor     | Logical Interface | Physical Interface |
| :-----------: | :---------------: | :----------------: |
|     Admin     |        GUI        |         PC         |
|   Operator    |        GUI        |         PC         |
|    Viewer     |        GUI        |         PC         |
| Database Host |        API        |      Internet      |
|   Networks    |  ConnectGateways  |      Internet      |
|   Gateways    |  ConnectSensors   |  Serial Interface  |
|    Sensors    |    ReadMeasure    |  Serial Interface  |

# Stories and personas

\<A Persona is a realistic impersonation of an actor. Define here a few personas and describe in plain text how a persona interacts with the system>

\<Persona is-an-instance-of actor>

\<stories will be formalized later as scenarios in use cases>

# Functional and non functional requirements

## Functional Requirements

\<In the form DO SOMETHING, or VERB NOUN, describe high level capabilities of the system>

\<they match to high level use cases>

|        ID         |                             Description                             |
| :---------------: | :-----------------------------------------------------------------: |
|     AdminFR3      |                          **Manage Users**                           |
|    AdminFR3.1     |              CRUD (create, read, update, delete) user               |
|    AdminFR3.4     |             Change user's role (admin/viewer/operator)              |
|    AdminFR3.5     |                       Log all users activity                        |
|    AdminFR3.6     |                             Block user                              |
|     AdminFR4      |              **Manage network, gateways and sensors**               |
|    AdminFR4.1     |             CRUD (create, read, update, delete) network             |
|    AdminFR4.2     |             CRUD (create, read, update, delete) gateway             |
|    AdminFR4.3     |             CRUD (create, read, update, delete) sensor              |
|   AuthSystemFR2   |                               Sign In                               |
|   AuthSystemFR3   |                               Log In                                |
|   AuthSystemFR4   |                               Log Out                               |
|   AuthSystemFR6   |                           Change password                           |
|   AuthSystemFR8   |                         _Token management_                          |
|  AuthSystemFR8.1  |              CRUD (create, read, update, delete) token              |
|    GatewayFR1     |                             **Network**                             |
|   GatewayFR1.1    |                   Connect a gateway to a network                    |
|   GatewayFR1.5    |                            Transmit data                            |
|   GatewayFR1.6    |                  Disconnect a gateway from network                  |
|    GatewayFR2     |                             **Sensors**                             |
|   GatewayFR2.1    |                    Connect a sensor to a gateway                    |
|   GatewayFR2.2    |                 Disconnect a sensor from a gateway                  |
|   GatewayFR2.5    |                 Convert analog data to digital data                 |
|   GatewayFR1.4    |                   Do a measure every ten minutes                    |
|  MeasurementsFR1  |                        _Manage Measurements_                        |
| MeasurementsFR1.1 | Record measurements from sensors and associate with correct gateway |
| MeasurementsFR1.2 |             Store measurements with value and timestamp             |
| MeasurementsFR1.3 |               Convert local time zone to and from utc               |
|    AdminFR4.7     |           CRUD (create, read, update, delete) measurement           |
|    AdminFR4.7     |                      Validate a set of measure                      |
|  StatisticalFR1   |                    Process Statistical Analysis                     |
| StatisticalFR1.1  |     Include start and end dates in statistical analysis results     |
| StatisticalFR1.2  |                            Compute mean                             |
| StatisticalFR1.2  |                          Compute variance                           |
| StatisticalFR1.2  |                         Compute thresholds                          |
| StatisticalFR1.3  |                          Identify outliers                          |
| StatisticalFR1.4  |             Flag outlier measurements in data retrieval             |
|     ViewerFR5     |             Retrieve Statistics about a set of sensors              |

|   ID    |                                 Description                                  |
| :-----: | :--------------------------------------------------------------------------: |
| **FR1** |                               **Manage Users**                               |
|  FR1.1  |                   CRUD (create, read, update, delete) user                   |
|  FR1.2  |                  Change user's role (admin/viewer/operator)                  |
|  FR1.3  |                            Log all users activity                            |
|  FR1.4  |                                  Block user                                  |
| **FR2** |                              **Authentication**                              |
|  FR2.1  |                                   Sign Up                                    |
|  FR2.2  |                                    Log In                                    |
|  FR2.3  |                                   Log Out                                    |
|  FR2.4  |                               Change password                                |
|  FR2.5  |                  CRUD (create, read, update, delete) token                   |
| **FR3** |                  **Manage networks, gateways and sensors**                   |
|  FR3.1  |                 CRUD (create, read, update, delete) network                  |
|  FR3.2  |                 CRUD (create, read, update, delete) gateway                  |
|  FR3.3  |                  CRUD (create, read, update, delete) sensor                  |
|  FR3.4  |                        Connect a gateway to a network                        |
|  FR3.5  |                      Disconnect a gateway from network                       |
|  FR3.6  |                        Connect a sensor to a gateway                         |
|  FR3.7  |                      Disconnect a sensor from a gateway                      |
| **FR4** |                          **Network Communication**                           |
|  FR4.1  |                 Transmit measurements from gateway to server                 |
| **FR5** |                          **Gateway Functionality**                           |
|  FR5.1  |          Receives data from connected sensors via serial interfaces          |
|  FR5.2  |        Digitally converts sensor data (if analog) before transmission        |
|  FR5.3  |   Sends timestamped measurements to the GeoControl server over the network   |
| **FR6** |                          **Sensors Functionality**                           |
|  FR6.1  |                     Takes a measurement every 10 minutes                     |
|  FR6.2  |      Sends measured values to assigned gateway via a serial connection       |
| **FR7** |                           **Manage Measurements**                            |
|  FR7.1  | Record measurements from sensors and associate them with the correct gateway |
|  FR7.2  |             Store measurement values along with their timestamps             |
|  FR7.3  |  Convert timestamps from the sensor’s local timezone to UTC and vice versa   |
|  FR7.4  |               CRUD (create, read, update, delete) measurement                |
|  FR7.5  |                        Validate a set of measurements                        |
| **FR8** |                           **Statistical Analysis**                           |
|  FR8.1  |                  Perform statistical analysis on a dataset                   |
|  FR8.2  |             Include start and end timestamps in analysis results             |
|  FR8.3  |   Compute the mean (μ) of sensor measurements over the selected time span    |
|  FR8.4  |               Compute the variance (σ²) of sensor measurements               |
|  FR8.5  |                      Compute upper and lower thresholds                      |
|  FR8.6  |           Identify outlier values that exceed computed thresholds            |
|  FR8.7  |                         Flag outliers in the dataset                         |
|  FR8.8  |             Retrieve statistics for a selected group of sensors              |

## Table of Rights

| ID  | Name                                  | Admin |     Operator      |      Viewer       | Database Host | Networks | Gateways | Sensors |
| :-: | :------------------------------------ | :---: | :---------------: | :---------------: | :-----------: | :------: | :------: | :-----: |
| FR1 | Manage Users                          |   Y   |         N         |         N         |       –       |    –     |    –     |    –    |
| FR2 | Authentication                        |   Y   | Login/Logout only | Login/Logout only |       –       |    –     |    –     |    –    |
| FR3 | Manage networks, gateways and sensors |   Y   |         Y         |         N         |       –       |    –     |    –     |    –    |
| FR4 | Network Communication                 |   –   |         –         |         –         |       –       |    Y     |    –     |    –    |
| FR5 | Gateway Functionality                 |   –   |         –         |         –         |       –       |    –     |    Y     |    –    |
| FR6 | Sensor Functionality                  |   –   |         –         |         –         |       –       |    –     |    –     |    Y    |
| FR7 | Manage Measurement                    |   Y   |         Y         |         N         |     store     |    –     |    –     |    –    |
| FR8 | Statistical Analysis                  |   Y   |         Y         |     View only     |       –       |    –     |    –     |    –    |

## Non Functional Requirements

\<Describe constraints on functional requirements>

|  ID  | Type (efficiency, reliability, ..) |                                                               Description                                                                | Refers to |
| :--: | :--------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------------: | :-------: |
| NFR1 |            Reliability             |                                              No more then six missing measurements per year                                              |           |
| NFR2 |            Reliability             |                                     A sensor works for at least five year before any component fails                                     |           |
| NFR3 |            Reliability             |                                             Avaiability of the server: 99.99% () of one year                                             |           |
| NFR4 |              Security              |                                            Only Admin can access and change other users data                                             |           |
| NFR5 |              Security              |                                       Any user can access and change only its personal information                                       |           |
| NFR6 |              Security              |                                                            No malicious users                                                            |           |
| NFR7 |             Usability              | Time to enter application and retrive any statistical analysis of a given network < 7 minutes for user who is a PC user more than 1 year |           |
| NFR8 |             Usability              |                          User Satisfaction Survey: avarage grade 4 (scale 1 to 5) with at least 20 respondants                           |           |
| NFR9 |             Efficiency             |                                          Response time for all functions < 0.5 s except for ...                                          |           |
| NFR  |             Efficiency             |                                                                   ...                                                                    |           |
| NFR  |            Portability             |                                                                   ...                                                                    |           |
| NFR  |          Maintainability           |                                                                   ...                                                                    |           |

|  ID   |      Type       | Description                                                                                                                                  |       Refers to       |
| :---: | :-------------: | :------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------: |
| NFR1  |   Reliability   | No more than six measurements per sensor per year may be lost.                                                                               |       FR6, FR7        |
| NFR2  |   Reliability   | Each sensor must function for at least 5 years without component failure under normal usage.                                                 |    Hardware design    |
| NFR3  |   Reliability   | System (server) availability of at least 99.99% annually.                                                                                    | All system operations |
| NFR4  |    Security     | Only Admin users can access or modify other users' data or roles.                                                                            |       FR1, FR2        |
| NFR5  |    Security     | Each user can only access and modify their own personal information.                                                                         |         FR2.4         |
| NFR6  |    Security     | The system must prevent unauthorized access and block malicious behavior (e.g., brute-force login attempts, token abuse).                    |     FR2.2, FR2.5      |
| NFR7  |    Usability    | For experienced users (PC users for >1 year), time to access the system and retrieve statistical analysis for a network must be < 7 minutes. |          FR8          |
| NFR8  |    Usability    | User satisfaction (via post-deployment survey) must average at least 4 out of 5 with a minimum of 20 respondents.                            |  General system use   |
| NFR9  |   Efficiency    | Response time for standard operations (CRUD, login, browsing) should be < 0.5 seconds, except for heavy analytics or batch operations.       |        FR1–FR8        |
| NFR10 |   Efficiency    | Statistical analysis processes must complete within 30 seconds for datasets under 1 million records.                                         |          FR8          |
| NFR11 |   Portability   | The system must be deployable on Linux and Windows servers, and compatible with major web browsers (Chrome, Firefox, Edge).                  |      Deployment       |
| NFR12 | Maintainability | The system should support modular updates with minimal downtime (< 1 hour) and clear documentation for maintainers.                          |    System updates     |
| NFR13 | Maintainability | Codebase must be documented to allow onboarding of a new developer within 1 week.                                                            |      Development      |

# Use case diagram and use cases

## Use case diagram

\<define here UML Use case diagram UCD summarizing all use cases, and their relationships>

\<next describe here each use case in the UCD>

### Use case 1, UC1

| Actors Involved  |                                                                      |
| :--------------: | :------------------------------------------------------------------: |
|   Precondition   | \<Boolean expression, must evaluate to true before the UC can start> |
|  Post condition  |  \<Boolean expression, must evaluate to true after UC is finished>   |
| Nominal Scenario |         \<Textual description of actions executed by the UC>         |
|     Variants     |                      \<other normal executions>                      |
|    Exceptions    |                        \<exceptions, errors >                        |

##### Scenario 1.1

\<describe here scenarios instances of UC1>

\<a scenario is a sequence of steps that corresponds to a particular execution of one use case>

\<a scenario is a more formal description of a story>

\<only relevant scenarios should be described>

|  Scenario 1.1  |                                                                            |
| :------------: | :------------------------------------------------------------------------: |
|  Precondition  | \<Boolean expression, must evaluate to true before the scenario can start> |
| Post condition |  \<Boolean expression, must evaluate to true after scenario is finished>   |
|     Step#      |                                Description                                 |
|       1        |                                                                            |
|       2        |                                                                            |
|      ...       |                                                                            |

##### Scenario 1.2

##### Scenario 1.x

### Use case 2, UC2

..

### Use case x, UCx

..

# Glossary

\<use UML class diagram to define important terms, or concepts in the domain of the application, and their relationships>

\<concepts must be used consistently all over the document, ex in use cases, requirements etc>

# System Design

\<describe here system design>

\<must be consistent with Context diagram>

# Deployment Diagram

\<describe here deployment diagram >
