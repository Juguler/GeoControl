# Requirements Document - GeoControl

Date: 19-04-2025
Version: 1.0

| Version number |                    Change                    |
|:--------------:|:--------------------------------------------:|
|    V 0.1.0     |            Defined Business Model            |
|    V 0.1.1     | Defined Stackholders and a first draft of FR |
|    V 0.1.2     |            Context Diagram and FR            |
|    V 0.1.3     |              FR, NFR, Glossary               |
|    V 0.1.4     |                   Glossary                   |
|    V 0.1.5     |                  Use Cases                   |
|    V 0.1.6     |        Use Cases and use case diagram        |
|    V 0.1.7     |                    Review                    |
|     V 1.0      |                 Final review                 |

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
  - [Use cases](#use-cases)
    - [UC1](#use-case-1-uc1-managing-a-network)
    - [UC2](#use-case-2-uc2-creating-a-new-network)
    - [UC3](#use-case-3-uc3-attach-a-gateway-to-a-network)
    - [UC4](#use-case-4-uc4-managing-a-sensor)
    - [UC5](#use-case-5-uc5-retrieving-measurement-from-a-sensor)
    - [UC6](#use-case-6-uc6-an-admin-manages-a-user)
    - [UC7](#use-case-7-uc7-login)
    - [UC8](#use-case-8-uc8-logout)
    - [UC8](#use-case-9-uc9-manual-insertion-of-measurements)
    - [UC10](#use-case-10-uc10-reviewing-activity-logs)
    - [UC11](#use-case-11-uc11-manage-gateway)
    - [UC12](#use-case-12-uc12-show-statistics)
- [Glossary](#glossary)
- [System Design](#system-design)
- [Deployment Diagram](#deployment-diagram)

# Informal description

GeoControl is a software system built for monitoring a wide range of physical and environmental variables. It is adaptable to various use cases, including hydrogeological analysis in mountain areas, surveillance of historical buildings, and management of internal parameters like temperature and lighting in residential or work environments.

# Business Model

![Business Model Canvas](/doc/images/BusinessModelCanvas.png)

# Stakeholders

|                   Stakeholder Name                   |                                                                     Description                                                                     |
|:----------------------------------------------------:|:---------------------------------------------------------------------------------------------------------------------------------------------------:|
|                        Admin                         |                            A user with full control over all resources, including users, networks, and system settings.                             |
|                       Operator                       |                  A user with full control over networks, gateways, and sensors, primarily responsible for adding new measurements.                  |
|                        Viewer                        |                               A user with limited access, able only to consult and view data without making changes.                                |
|                       Network                        |           A logical container, identified by a unique code, used to organize and manage multiple gateways and sensors within the system.            |
|                       Gateway                        |     A physical device that connects to sensors, uniquely identified on a network, and converts their analog measurements into digital signals.      |
|                        Sensor                        | Physical devices, each uniquely identified, that measure physical quantities at regular intervals, but require a gateway to connect to the network. |
|                    Developer Team                    |                                 A group of individuals responsible for developing and maintaining the application.                                  |
|                  Maintenance Staff                   |                      A team responsible for installing, configuring, and maintaining sensors and gateways in designated areas.                      |
|                 Advertisement System                 |                                      An external system used to promote the web platform to private entities.                                       |
|                     Sales Staff                      |                            A team responsible for managing contracts and relationships with public and private entities.                            |
| Union of Mountain Communities of the Piedmont Region |                                            The commissioning organization or authority for the project.                                             |
|             Public and Private Entities              |                  The primary clients (both public and private organizations) who use the web platform for monitoring and analysis.                  |
|                      Suppliers                       |                                  External companies that provide sensors, gateways, and other necessary hardware.                                   |
|                         Area                         | A defined geographical area or building that an entity wishes to monitor for internal parameters (e.g., temperature) and conduct related analyses.  |
|                     Measurements                     |                           A collection of data points from a particular sensor, capturing physical quantities over time.                            |
|                 Statistics Analytics                 |                                  Insights derived from a collection of measurements for a specific area or sensor.                                  |

# Context Diagram and interfaces

## Context Diagram

![Context diagram](/doc/images/ContextDiagram.png)

## Interfaces

|  Actor   | Logical Interface | Physical Interface |
|:--------:|:-----------------:|:------------------:|
|  Admin   |        GUI        |         PC         |
| Operator |        GUI        |         PC         |
|  Viewer  |        GUI        |         PC         |
| Gateway  |   ManageGateway   |  Serial Interface  |
| Sensors  |   ManageSensor    |  Serial Interface  |

# Stories and personas

In this section, we define key personas—realistic representations of users—and illustrate how they interact with the GeoControl system through short, narrative-style stories. These personas are based on different stakeholder roles and help capture functional expectations from a user-centric perspective.

---

#### Persona 1: Anna – The System Administrator

**Role:** Admin  
**Background:** Anna is a senior IT administrator at the Union of Mountain Communities. With over 10 years of experience managing public IT systems, she is responsible for configuring new user accounts, assigning roles, and maintaining system integrity.  
**Goals:** Ensure secure and smooth operation of the platform, manage user access, and monitor system usage.

##### Story – Setting Up a New Monitoring Team

Anna receives a request to create new accounts for a group of technicians assigned to monitor a newly added mountain zone. She logs into the system, creates the user profiles, assigns the _Operator_ role. She later reviews system logs to ensure proper login activity and no unauthorized access attempts.

---

#### Persona 2: Gigio – The Field Operator

**Role:** Operator  
**Background:** Gigio works for the local governament and is responsible for updating the topology of devices installed in an area (e.g. adding new sensors, replacing gateways), and can also validate a set of measurements collected over time.
**Goals:** Add and configure the topology of a network of the system by connecting to its gateways and sensors and verify real-time data flow.

##### Story – Deploying New Sensors After a Landslide

After a landslide the local governament wants to monitor that area, so requested to the maintanance staff to put some sensors. When the hardware is properly placed Gigio logs into GeoControl, registers the sensors and gateways, and links them to the appropriate network.

---

#### Persona 3: Franca – A client

**Role:** Viewer
**Background:** Franca is a data scientist working on a collaborative research project with the Piedmont region, using historical data to model climate-related risk trends.  
**Goals:** Perform custom analysis.

##### Story – Analyzing Long-Term Hydrogeological Trends

Franca uses the statistical analysis module to download 3 years’ worth of sensor data related to soil moisture and rainfall in mountainous terrain. She applies advanced anomaly detection methods and shares findings with the Union of Mountain Communities to guide preventive maintenance strategies and infrastructure planning.

# Functional and non functional requirements

## Functional Requirements

|   ID    |                                              Description                                              |
|:-------:|:-----------------------------------------------------------------------------------------------------:|
| **FR1** |                                           **Manage Users**                                            |
|  FR1.1  |                               CRUD (create, read, update, delete) user                                |
|  FR1.2  |                              Change user's role (admin/viewer/operator)                               |
|  FR1.3  |                                        Log all users activity                                         |
|  FR1.4  |                               CRUD (create, read, update, delete) token                               |
| **FR2** |                                          **Authentication**                                           |
|  FR2.1  |                                                Log In                                                 |
|  FR2.2  |                                                Log Out                                                |
|  FR2.3  |                                            Change password                                            |
|  FR2.4  |                                          Recover credentials                                          |
|  FR2.5  |                        Attach token to subsequential requests of a logged user                        |
| **FR3** |                               **Manage networks, gateways and sensors**                               |
|  FR3.1  |                              CRUD (create, read, update, delete) network                              |
|  FR3.2  |                              CRUD (create, read, update, delete) gateway                              |
|  FR3.3  |                              CRUD (create, read, update, delete) sensor                               |
|  FR3.4  |                                     Attach a gateway to a network                                     |
|  FR3.5  |                                     Detach a gateway from network                                     |
|  FR3.6  |                                     Attach a sensor to a gateway                                      |
|  FR3.7  |                                    Detach a sensor from a gateway                                     |
| **FR4** |                                       **Gateway Functionality**                                       |
|  FR4.1  |                      Receives data from connected sensors via serial interfaces                       |
|  FR4.2  |                    Digitally converts sensor data (if analog) before transmission                     |
|  FR4.3  |               Sends timestamped measurements to the GeoControl server over the network                |
|  FR4.4  | Record measurements from sensors and associate them with the correct gateway and with their timestamp |
| **FR5** |                                       **Sensors Functionality**                                       |
|  FR5.1  |                                 Takes a measurement every 10 minutes                                  |
|  FR5.2  |                   Sends measured values to assigned gateway via a serial connection                   |
| **FR6** |                                        **Manage Measurements**                                        |
|  FR6.1  |               Convert timestamps from the sensor’s local timezone to UTC and vice versa               |
|  FR6.2  |                               Manual insertion of a set of measurements                               |
|  FR6.3  |                                   Retrieve measurement of a gateway                                   |
|  FR6.4  |                                   Retrieve measurement of a network                                   |
|  FR6.5  |                                   Retrieve measurement of a sensor                                    |
| **FR7** |                                       **Statistical Analysis**                                        |
|  FR7.1  |                         Include start and end timestamps in analysis results                          |
|  FR7.2  |                Compute the mean (μ) of sensor measurements over the selected time span                |
|  FR7.3  |                           Compute the variance (σ²) of sensor measurements                            |
|  FR7.4  |                                  Compute upper and lower thresholds                                   |
|  FR7.5  |                        Identify outlier values that exceed computed thresholds                        |
|  FR7.6  |                                     Flag outliers in the dataset                                      |
|  FR7.7  |                          Retrieve statistics for a selected group of sensors                          |

## Table of Rights

| ID  | Name                                  |             Admin              |            Operator            |         Viewer         | Gateways | Sensors |
|:---:|:--------------------------------------|:------------------------------:|:------------------------------:|:----------------------:|:--------:|:-------:|
| FR1 | Manage Users                          |               Y                |               N                |           N            |    N     |    N    |
| FR2 | Authentication                        |               Y                |               Y                |           Y            |    N     |    N    |
| FR3 | Manage networks, gateways and sensors |               Y                |               Y                |           N            |    N     |    N    |
| FR4 | Gateway Functionality                 |               N                |               N                |           N            |    Y     |    N    |
| FR5 | Sensor Functionality                  |               N                |               N                |           N            |    N     |    Y    |
| FR6 | Manage Measurement                    | FR 6.2, FR 6.3, FR 6.4, FR 6.5 | FR 6.2, FR 6.3, FR 6.4, FR 6.5 | FR 6.3, FR 6.4, FR 6.5 |    N     |    N    |
| FR7 | Statistical Analysis                  |             FR 7.7             |             FR 7.7             |         FR 7.7         |    N     |    N    |

## Non Functional Requirements

|  ID   |      Type       | Description                                                                                                                                  |       Refers to       |
|:-----:|:---------------:|:---------------------------------------------------------------------------------------------------------------------------------------------|:---------------------:|
| NFR1  |   Reliability   | No more than six measurements per sensor per year may be lost.                                                                               |     FR5, FR6, FR7     |
| NFR2  |   Reliability   | Each sensor must function for at least 5 years without component failure under normal usage.                                                 |    Hardware design    |
| NFR3  |   Reliability   | System (server) availability of at least 99.99% annually.                                                                                    | All system operations |
| NFR4  |    Security     | Only Admin users can access or modify other users' data or roles.                                                                            |       FR1, FR2        |
| NFR5  |    Security     | Each user can only access and modify their own personal information.                                                                         |         FR2.3         |
| NFR6  |    Security     | The system must prevent unauthorized access and block malicious behavior (e.g., brute-force login attempts, token abuse).                    |     FR2.1, FR2.4      |
| NFR7  |    Usability    | For experienced users (PC users for >1 year), time to access the system and retrieve statistical analysis for a network must be < 7 minutes. |         FR7.7         |
| NFR8  |    Usability    | User satisfaction (via post-deployment survey) must average at least 4 out of 5 with a minimum of 20 respondents.                            |  General system use   |
| NFR9  |   Efficiency    | Response time for standard operations (CRUD, login, browsing) should be < 0.5 seconds, except for heavy analytics or batch operations.       |        FR1–FR7        |
| NFR10 |   Efficiency    | Statistical analysis processes must complete within 30 seconds for datasets under 1 million records.                                         |          FR7          |
| NFR11 |   Portability   | The system must be deployable on Linux and Windows servers, and compatible with major web browsers (Chrome, Firefox, Edge).                  |      Deployment       |
| NFR12 | Maintainability | The system should support modular updates with minimal downtime (< 1 hour) and clear documentation for maintainers.                          |    System updates     |
| NFR13 | Maintainability | Codebase must be documented to allow onboarding of a new developer within 1 week.                                                            |      Development      |

# Use case diagram and use cases

## Use case diagram

![UseCases](/doc/images/UseCases.png)

## Use cases

### Use Case 1, UC1: Managing a Network

| Actors Involved  |                   Operator                    |
|:----------------:|:---------------------------------------------:|
|   Precondition   |           Operator must be logged.            |
|  Post condition  | The requested network is correctly retrieved. |
| Nominal Scenario |                 Scenario 1.1                  |
|     Variants     |                       -                       |
|    Exceptions    |                 Scenario 1.2                  |

##### Scenario 1.1:

|  Scenario 1.1  |              Operator requires a  network               |
|:--------------:|:-------------------------------------------------------:|
|  Precondition  |               Operator is authenticated.                |
| Post condition |      The requested network is correctly retrieved.      |
|     Step#      |                       Description                       |
|       1        | The operator asks to the system to retrieve a network.  |
|       2        |      The system requires the name of the network.       |
|       3        |     The operator insert the requested information.      |
|       4        | The system checks. If success a new network is created. |

##### Scenario 1.2
    - The requested network does not exist.

### Use Case 2, UC2: Creating a New Network

| Actors Involved  |         Operator         |
|:----------------:|:------------------------:|
|   Precondition   | Operator must be logged  |
|  Post condition  | A new network is created |
| Nominal Scenario |       Scenario 2.1       |
|     Variants     |       Scenario 2.2       |
|    Exceptions    |  Scenario 2.3, 2.4, 2.5  |

##### Scenario 2.1:

|  Scenario 2.1  |                         Operator configures a new network                         |
|:--------------:|:---------------------------------------------------------------------------------:|
|  Precondition  |                            Operator is authenticated.                             |
| Post condition |                             A new network is created.                             |
|     Step#      |                                    Description                                    |
|       1        |             The operator asks to the system to create a new network.              |
|       2        |                   The system requires a name and a description.                   |
|       3        |                  The operator insert the requested information.                   |
|       4        | The system checks if the name satisfy rules. If success a new network is created. |

##### Scenario 2.2:

    - An admin configures a new network.

##### Scenario 2.3:

    - A viewer tries to create a new network.

##### Scenario 2.4:

    - The name or the description of the network are not compliant with naming rules.

##### Scenario 2.5:

    - Communication error.

### Use Case 3, UC3: Attach a gateway to a network
| Actors Involved  |                                                       Operator                                                        |
|:----------------:|:---------------------------------------------------------------------------------------------------------------------:|
|   Precondition   | A network must exist; operator has logged in; gateway already deployed in the territory and inserted into the system. |
|  Post condition  |                                       A new gateway is attached to the network                                        |
| Nominal Scenario |                                                     Scenario 3.1                                                      |
|     Variants     |                                                     Scenario 3.2                                                      |
|    Exceptions    |                                                     Scenario 3.3                                                      |

##### Scenario 3.1: Attach a gateway to a network
|  Scenario 3.1  |                                                                                                                       |
|:--------------:|:---------------------------------------------------------------------------------------------------------------------:|
|  Precondition  | A network must exist; operator has logged in; gateway already deployed in the territory and inserted into the system. |
| Post condition |                                       A new gateway is attached to the network                                        |
|     Step#      |                                                      Description                                                      |
|       1        |                                Operator requires to the system to connect to a network                                |
|       2        |                                   System requires to select a network and a gateway                                   |
|       3        |                                                    Operator insert                                                    |
|       4        |                                             System checks. If ok attached                                             |

##### Scenario 3.2: 
    - Attach multiple gateways to the same network.
##### Scenario 3.3:
    - Wrong inputs.

### Use Case 4, UC4: Managing a Sensor

| Actors Involved  |                           Operator                            |
|:----------------:|:-------------------------------------------------------------:|
|   Precondition   | A network must exist; operator must have configuration rights |
|  Post condition  | Devices are integrated and transmitting data to the platform  |
| Nominal Scenario |                         Scenario 4.1                          |
|     Variants     |                         Scenario 4.2                          |
|    Exceptions    |          Scenario 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9           |

#### Scenario 4.1:
    - Manual Device Addition

|  Scenario 4.1  |                                                                                |
|:--------------:|:------------------------------------------------------------------------------:|
|  Precondition  |                Devices are physically installed and powered on                 |
| Post condition |             Devices registered and communicating with the gateway              |
|     Step#      |                                  Description                                   |
|       1        |     Operator logs into system and selects the correct network and gateway      |
|       2        |                     Asks to the system to add a new sensor                     |
|       3        | The system request for additional informations (serial number, type, location) |
|       4        |                            The operator writes them                            |
|       5        |               The system checks if the inserted data are correct               |
|       6        |      The system checks the sensor connection. If ok a new sensor is added      |

#### Scenario 4.2:
     - A set of sensors is connected to the same gateway at once.

#### Scenario 4.3
     - Change network.

#### Scenario 4.4
    - Change gateway.
  
##### Scenario 4.5:
     - Connection timeout during device registration process.

##### Scenario 4.6:
    - Gateway lost the internet connection during device configuration.

##### Scenario 4.7:
    - The network does not exists.

##### Scenario 4.8:
    - The gateway does not exists.
##### Scenario 4.9:
    - The informations about the sensor are not correct.


### Use Case 5, UC5: Retrieving Measurement from a Sensor

| Actors Involved  |                                   Viewer                                   |
|:----------------:|:--------------------------------------------------------------------------:|
|   Precondition   | System must store historical sensor data for the selected area of interest |
|  Post condition  |                           A measure is provided                            |
| Nominal Scenario |                                Scenario 5.1                                |
|     Variants     |                             Scenario 5.2, 5.3                              |
|    Exceptions    |                           Scenario 5.4, 5.5, 5.6                           |

##### Scenario 5.1:
     - Retriving Last Measurement from a sensor.

|  Scenario 5.1  |                                                                                      |
|:--------------:|:------------------------------------------------------------------------------------:|
|  Precondition  |              Sensors have been operating, the viewer is already logged               |
| Post condition |                       Data exported and saved in usable format                       |
|     Step#      |                                     Description                                      |
|       1        |                     The viewer asks to retrieve the last measure                     |
|       2        |               The system asks to identify network, gateway and sensor.               |
|       3        |                               The viewer inserts them.                               |
|       4        | The system checks the inputs, if ok the last measurement of that sensor is retrived. |

##### Scenario 5.2: 
    - Viewer requires a set of measurements from a sensor in range of time.

##### Scenario 5.3: 
    - Viewer requires a set of measurements from a set of sensors placed in the same network in range of time.
##### Scenario 5.4:
     - The server does not respond.

##### Scenario 5.5:
     - The viewer has inserted wrong inputs.

##### Scenario 5.6:
    - A measurment is missing.

### Use Case 6, UC6: An admin manages a user

| Actors Involved  |             Admin             |
|:----------------:|:-----------------------------:|
|   Precondition   |    Admin must be logged in    |
|  Post condition  | Admin has modified an account |
| Nominal Scenario |         Scenario 6.1          |
|     Variants     |       Scenario 6.2, 6.3       |
|    Exceptions    |    Scenario 6.4, 6.5, 6.6     |

##### Scenario 6.1:
    - Admin creates a new user

|  Scenario 6.1  |                                                                                              |
|:--------------:|:--------------------------------------------------------------------------------------------:|
|  Precondition  |                                   Admin must be logged in                                    |
| Post condition |               User receives login credentials. System submit token generation                |
|     Step#      |                                         Description                                          |
|       1        |                      The admin asks to the system to create a new user                       |
|       2        |                           The admin inserts name, email, and role                            |
|       3        |           The system checks if the inputs are correct. If ok a new user is created           |
|       4        |                 System sends email to the new user with password setup link                  |

##### Scenario 6.2: 
     - Admin updates an existing user's permissions due to role change.

##### Scenario 6.3: 
     - Admin revokes access for a departing employee.

##### Scenario 6.4: 
     - Email delivery failure prevents user from registering.

##### Scenario 6.5:
     - User already created.

##### Scenario 6.6:
      - Wrong inputs.

### Use Case 7, UC7: Login

| Actors Involved  |                                            User                                            |
|:----------------:|:------------------------------------------------------------------------------------------:|
|   Precondition   |                                 User must have an account                                  |
|  Post condition  | User is logged into the account. Its token is now attached to the subsequential requestes. |
| Nominal Scenario |                                        Scenario 7.1                                        |
|     Variants     |                                             -                                              |
|    Exceptions    |                                   Scenario 7.2, 7.3, 7.4                                   |

##### Scenario 7.1:

|  Scenario 7.1  |                                                           |
|:--------------:|:---------------------------------------------------------:|
|  Precondition  |                 User must have an account                 |
| Post condition |   User is logged into the account and a token is given    |
|     Step#      |                        Description                        |
|       1        |                  User requires to log in                  |
|       2        |             System asks username and password             |
|       3        |             User enters username and password             |
|       4        | System checks username and password. If Ok notify success |

##### Scenario 7.2:
    - User insert a wrong username.

##### Scenario 7.3:
    - User insert a wrong password.

##### Scenario 7.4:
    - User forgot password, recover password procedure.

### Use Case 8, UC8: Logout

| Actors Involved  |           Viewer           |
|:----------------:|:--------------------------:|
|   Precondition   |   User must be logged in   |
|  Post condition  | User is not logged anymore |
| Nominal Scenario |        Scenario 8.1        |
|     Variants     |             –              |
|    Exceptions    |             –              |

##### Scenario 8.1:
|  Scenario 8.1  |                                                  |
|:--------------:|:------------------------------------------------:|
|  Precondition  |              User must be logged in              |
| Post condition |            User is not logged anymore            |
|     Step#      |                   Description                    |
|       1        |             User requires to log out             |
|       2        |    System logs the user out from its account     |

### Use Case 9, UC9: Manual insertion of measurements

| Actors Involved  |           Operator            |
|:----------------:|:-----------------------------:|
|   Precondition   |  Operator must be logged in   |
|  Post condition  | New measurements are inserted |
| Nominal Scenario |         Scenario 9.1          |
|     Variants     |              9.2              |
|    Exceptions    |         9.3, 9.4, 9.5         |

##### Scenario 9.1: 
     - Operator inserts one measurement for one sensor.

|  Scenario 9.1  |                                                                                       |
|:--------------:|:-------------------------------------------------------------------------------------:|
|  Precondition  |                              Operator must be logged in                               |
| Post condition |                             New measurements are inserted                             |
|     Step#      |                                      Description                                      |
|       1        |              Operator requires to the system to insert a new measurment               |
|       2        | System asks which network, gateway and sensor they want to insert the measurement for |
|       3        |                             Operator inserts informations                             |
|       4        |                      System checks. If Ok, asks for measurement                       |
|       5        |                             Operator inserts measurement                              |
|       6        |                System checks measurement. If Ok, store the measurement                |

##### Scenario 9.2:
     - Operator inserts different measurements for different sensors belonging to the same network and gateway at the same time.

##### Scenario 9.3:
    - Operator inserts an invalid input.

##### Scenario 9.4:
    - Operator inserts an invalid measurement.

##### Scenario 9.5:
    - Server does not respond.

---

### Use Case 10, UC10: Reviewing Activity Logs

| Actors Involved  |                  Admin                   |
| :--------------: |:----------------------------------------:|
|   Precondition   | System has log data, Admin has logged in |
|  Post condition  |           Admin accesses logs            |
| Nominal Scenario |              Scenario 10.1               |
|     Variants     |              Scenario 10.2               |
|    Exceptions    |              Scenario 10.3               |

##### Scenario 10.1: 
      - Admin views user activity history.

| Scenario 10.1  |                                                              |
|:--------------:|:------------------------------------------------------------:|
|  Precondition  |              Admin is logged in and has access               |
| Post condition |        Admin can see and download user activity data         |
|     Step#      |                         Description                          |
|       1        | Admin asks to the system to access the log acivity of a user |
|       2        |                Systems asks to select a user                 |
|       3        |                       Admin insert it                        |
|       4        |                      If ok, log given.                       |

##### Scenario 10.2:

    - Admin asks the log activity of a set of users.

###### Scenario 10.3:

    - Log download fails due to incomplete data or corruption.

### Use Case 11, UC11: Manage Gateway

| Actors Involved  |                  Operator                   |
|:----------------:|:-------------------------------------------:|
|   Precondition   |           Operator must be logged           |
|  Post condition  | The requested gateway is correctly retrived |
| Nominal Scenario |                Scenario 11.1                |
|     Variants     |                Scenario 11.2                |
|    Exceptions    |             Scenario 11.3, 11.4             |

##### Scenario 11.1:

| Scenario 11.1  |               Operator requires a gateway                |
|:--------------:|:--------------------------------------------------------:|
|  Precondition  |                Operator is authenticated.                |
| Post condition |       The requested gateway is correctly retrived.       |
|     Step#      |                       Description                        |
|       1        |  The operator asks to the system to retrieve a gateway.  |
|       2        |       The system requires the name of the gateway.       |
|       3        |      The operator insert the requested information.      |
|       4        | The system checks. If success a new network is retrived. |

##### Scenario 11.2

      - CRUD operations on the retrieve network.

##### Scenario 11.3
      - Operator asks to retrieve a set of gateways.

##### Scenario 11.4
      - Operator inserts wrong inputs.

### Use Case 12, UC12: Show Statistics

| Actors Involved  |               Viewer               |
|:----------------:|:----------------------------------:|
|   Precondition   |       Viewer must be logged        |
|  Post condition  | The requested statistics are shown |
| Nominal Scenario |           Scenario 12.1            |
|     Variants     |           Scenario 12.2            |
|    Exceptions    |        Scenario 12.3, 12.4         |

##### Scenario 12.1

| Scenario 12.1  |               Viewer requires to view some statitics                |
|:--------------:|:-------------------------------------------------------------------:|
|  Precondition  |                      Viewer is authenticated.                       |
| Post condition |                 The requested statistics are shown.                 |
|     Step#      |                             Description                             |
|       1        |      The operator asks to the system to show some statistics.       |
|       2        | The system requires network, gateways, sensors and a range of time. |
|       3        |           The operator insert the requested information.            |
|       4        |          The system checks. If success starts to compute.           |
|       5        |           If computed successly the statistics are shown.           |

##### Scenario 12.2

    - Viewer asks to show only specific statistics.

##### Scenario 12.3
    - Viewer insert wrong inputs.

#### Scenario 12.4
    - Computing error.

# Glossary
![Glossary](/doc/images/Glossary.png)

- Authentication: Issued by the system, it will be included in Authorization header of subsequent requests.
- Viewer: A user who wants to use the GeoControl application in order to retrieve some information, like statistical analysis, about a particular area of interest like a building or a geographical area.
- Operator: A user who wants to use the GeoControl application in order to apport some changes, regarding networks. gateways or sensors, or wants to insert a set of measures.
- Admin: A user who wants to use the GeoControl application in order to apport some changes, regarding networks. gateways or sensors, insert a set of measures or manage other users.
- Network: A logical representation of a set of gateways belonging to the same area of interest.
- Digital Measurement: The digital measure, with a UTC format timestamp, produced by a gateway.
- Gateway: A physical device  to whom are attached different sensors, deals with the analog to digital conversion of their measurements and transmit them over a network.
- Analog Measure: The analog measure, with a local format timestamp, produced by a sensor. 
- Sensor: A physical device able to make a particular measure.
- Stats: Statistical analysis computed about on a collection of digital measurement belonging to the same network.
- Area: a geographical area or a building which is monitored trough sensors.
- User: a physical person who is interested in using GeoControl.
# System Design
![Context diagram](/doc/images/SystemDiagram.png)

# Deployment Diagram

![Deployment Diagram](/doc/images/DeploymentDiagram.png)
