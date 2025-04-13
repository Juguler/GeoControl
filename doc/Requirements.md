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
|:----------------------------------------------------:|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------:|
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

## Interfaces

\<describe here each interface in the context diagram>


|        Actor         |    Logical Interface     | Physical Interface |
|:--------------------:|:------------------------:|:------------------:|
|        Admin         | Graphical User interface |         PC         |
| Advertisment System  |           API            |      Internet      |
| Authorization System |           API            |      Internet      |
|    Database Host     |           API            |      Internet      |
|       Gateway        |      ConnectSensors      |  Serial Interface  |
|       Networks       |     ConnectGateways      |      Internet      |
|       Operator       | Graphical User interface |  PC  |
|        Sensor        |       ReadMeasure        |  Serial Interface  |
|        Viewer        | Graphical User interface |  PC  |

# Stories and personas

\<A Persona is a realistic impersonation of an actor. Define here a few personas and describe in plain text how a persona interacts with the system>

\<Persona is-an-instance-of actor>

\<stories will be formalized later as scenarios in use cases>

# Functional and non functional requirements

## Functional Requirements

\<In the form DO SOMETHING, or VERB NOUN, describe high level capabilities of the system>

\<they match to high level use cases>

|  ID   | Description |
| :---: | :---------: |
## Measurements FR
| FR1 | Manage Measurements |
| FR1.1 | Record measurements from gateways and associate with correct sensors   |
| FR1.2 | Store measurements with value and timestamp   |
| FR1.3 | Convert timestamps in ISO 8601 format and store them using local timezone |
| FR1.4 | Return timestamps in UTC when retrieving data   |
| FR1.5 | Ensure no more than six measurements per year, per sensor, are lost | ## It may be discarded later to be added to security table
| FR2 | Access Measurements |
| FR2.1 | Allow admin and operator users to store measurements for sensors   |
| FR2.2 | Allow users to retrieve measurements for specific sensors |
| FR2.3 | Allow users to retrieve measurements for multiple sensors in a network |
| FR2.4 | Allow users to retrieve measurements for a specific zone |
| FR2.5 | Support filtering measurements by time interval |

## Statistical Analysis FR
| FR1 | Process Statistical Analysis |
| FR1.1 | Include start and end dates in statistical analysis results |
| FR1.2 | Provide mean, variance, upper threshold, and lower threshold values in results |
| FR1.3 | Identify outliers |
| FR1.4 | Flag outlier measurements in data retrieval |
| FR2 | Access Statistical Data |
| FR2.1 | Allow users to retrieve statistical analysis for specific sensors and for specific time interval|
| FR2.2 | Allow users to retrieve statistical analysis for multiple sensors in a network |
| FR2.3 | Allow users to retrieve statistical analysis for a specific zone |


## Non Functional Requirements

\<Describe constraints on functional requirements>

|   ID    | Type (efficiency, reliability, ..) | Description | Refers to |
| :-----: | :--------------------------------: | :---------: | :-------: |
|  NFR1   |                                    |             |           |
|  NFR2   |                                    |             |           |
|  NFR3   |                                    |             |           |
| NFRx .. |                                    |             |           |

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
