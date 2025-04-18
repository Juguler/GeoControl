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

(new version below)
GeoControl is a software system built for monitoring a wide range of physical and environmental variables. It is adaptable to various use cases, including hydrogeological analysis in mountain areas, surveillance of historical buildings, and management of internal parameters like temperature and lighting in residential or work environments.

# Business Model

![Business Model Canvas](/doc/images/BusinessModelCanvas.png)

# Stakeholders

|                   Stakeholder Name                   |                                                                     Description                                                                     |
| :--------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------: |
|                        Admin                         |                            A user with full control over all resources, including users, networks, and system settings.                             |
|                       Operator                       |                  A user with full control over networks, gateways, and sensors, primarily responsible for adding new measurements.                  |
|                        Viewer                        |                               A user with limited access, able only to consult and view data without making changes.                                |
|                       Networks                       |           A logical container, identified by a unique code, used to organize and manage multiple gateways and sensors within the system.            |
|                       Gateway                        |     A physical device that connects to sensors, uniquely identified on a network, and converts their analog measurements into digital signals.      |
|                       Sensors                        | Physical devices, each uniquely identified, that measure physical quantities at regular intervals, but require a gateway to connect to the network. |
|                    Developer Team                    |                                 A group of individuals responsible for developing and maintaining the application.                                  |
|                    Database Host                     |                                         An external system that manages the database for the web platform.                                          |
|                  Maintenance Staff                   |                      A team responsible for installing, configuring, and maintaining sensors and gateways in designated areas.                      |
|                 Advertisement System                 |                                      An external system used to promote the web platform to private entities.                                       |
|                     Sales Staff                      |                            A team responsible for managing contracts and relationships with public and private entities.                            |
| Union of Mountain Communities of the Piedmont Region |                                            The commissioning organization or authority for the project.                                             |
|             Public and Private Entities              |                  The primary clients (both public and private organizations) who use the web platform for monitoring and analysis.                  |
|                      Suppliers                       |                                  External companies that provide sensors, gateways, and other necessary hardware.                                   |
|                         Zone                         | A defined geographical area or building that an entity wishes to monitor for internal parameters (e.g., temperature) and conduct related analyses.  |
|                     Measurements                     |                           A collection of data points from a particular sensor, capturing physical quantities over time.                            |
|                Statistics Analytical                 |                                  insights derived from a collection of measurements for a specific area or sensor.                                  |

# Context Diagram and interfaces

## Context Diagram

![Context diagram](/doc/images/ContextDiagram.png)

## Interfaces

\<describe here each interface in the context diagram>

|  Actor   | Logical Interface | Physical Interface |
| :------: | :---------------: | :----------------: |
|  Admin   |        GUI        |         PC         |
| Operator |        GUI        |         PC         |
|  Viewer  |        GUI        |         PC         |
| Networks |  ConnectGateways  |      Internet      |
| Gateways |  ConnectSensors   |  Serial Interface  |
| Sensors  |    ReadMeasure    |  Serial Interface  |

# Stories and personas

\<A Persona is a realistic impersonation of an actor. Define here a few personas and describe in plain text how a persona interacts with the system>

\<Persona is-an-instance-of actor>

\<stories will be formalized later as scenarios in use cases>

# Stories and Personas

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

| ID  | Name                                  | Admin |     Operator      |      Viewer       | Networks | Gateways | Sensors |
| :-: | :------------------------------------ | :---: | :---------------: | :---------------: | :------: | :------: | :-----: |
| FR1 | Manage Users                          |   Y   |         N         |         N         |    –     |    –     |    –    |
| FR2 | Authentication                        |   Y   | Login/Logout only | Login/Logout only |    –     |    –     |    –    |
| FR3 | Manage networks, gateways and sensors |   Y   |         Y         |         N         |    –     |    –     |    –    |
| FR4 | Network Communication                 |   –   |         –         |         –         |    Y     |    –     |    –    |
| FR5 | Gateway Functionality                 |   –   |         –         |         –         |    –     |    Y     |    –    |
| FR6 | Sensor Functionality                  |   –   |         –         |         –         |    –     |    –     |    Y    |
| FR7 | Manage Measurement                    |   Y   |         Y         |         N         |    –     |    –     |    –    |
| FR8 | Statistical Analysis                  |   Y   |         Y         |     View only     |    –     |    –     |    –    |

## Non Functional Requirements

\<Describe constraints on functional requirements>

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

### Use Case 1, UC1: Configuring a New Network

| Actors Involved  |         Operator         |
| :--------------: | :----------------------: |
|   Precondition   | Operator must be logged  |
|  Post condition  | A new network is created |
| Nominal Scenario |       Scenario 1.1       |
|     Variants     |       Scenario 1.2       |
|    Exceptions    |  Scenario 1.3, 1.4, 1.5  |

#### Scenario 1.1:

|  Scenario 1.1  |                         Operator configures a new network                         |
| :------------: | :-------------------------------------------------------------------------------: |
|  Precondition  |                            Operator is authenticated.                             |
| Post condition |                             A new network is created.                             |
|     Step#      |                                    Description                                    |
|       1        |             The operator asks to the system to create a new network,              |
|       2        |                   The system requires a name and a description.                   |
|       3        |                  The operator insert the requested information.                   |
|       4        | The system checks if the name satisfy rules. If success a new network is created. |

#### Scenario 1.2:

- An admin configures a new network.

#### Scenario 1.3:

- A viewer tries to create a new network

#### Scenario 1.4:

- The name or the description of the network are not compliant with naming rules

#### Scenario 1.5:

- Communication error

### Use Case 2, UC2: Deploying a Sensor and Gateway Network

| Actors Involved  |                           Operator                           |
| :--------------: | :----------------------------------------------------------: |
|   Precondition   |   Zone must exist; operator must have configuration rights   |
|  Post condition  | Devices are integrated and transmitting data to the platform |
| Nominal Scenario |       Operator installs, configures, and tests devices       |
|     Variants     |  Auto-discovery of devices, import device metadata via file  |
|    Exceptions    |    Connection timeout, metadata mismatch, gateway offline    |

### Scenario 2.1: Manual Device Addition

|  Scenario 2.1  |    Operator adds each device manually post-installation     |
| :------------: | :---------------------------------------------------------: |
|  Precondition  |       Devices are physically installed and powered on       |
| Post condition |    Devices registered and communicating with the gateway    |
|     Step#      |                         Description                         |
|       1        |   Operator logs into system and selects the correct zone    |
|       2        | Navigates to "Device Configuration" and clicks "Add Device" |
|       3        |       Inputs metadata: serial number, type, location        |
|       4        |                  Links device to a gateway                  |
|       5        |                   Runs connectivity test                    |
|       6        |  Sets data collection intervals and saves device settings   |

#### Scenario 2.2: Auto-Discovery Enabled Deployment

|  Scenario 2.2  | Operator allows the system to detect all active devices automatically |
| :------------: | :-------------------------------------------------------------------: |
|  Precondition  |           Auto-discovery is supported by installed hardware           |
| Post condition |          All devices automatically appear and are configured          |
|     Step#      |                              Description                              |
|       1        |           Operator selects zone and opens device dashboard            |
|       2        |              Activates "Auto-Discovery Mode" on gateway               |
|       3        |                    System lists discovered devices                    |
|       4        |      Operator assigns metadata to each device and validates them      |
|       5        |     Saves changes and confirms device operation on live data view     |

Scenario 2.3: Batch Import via CSV

#### Scenario 2.3: Batch Import via CSV

|  Scenario 1.1  | Operator uploads a CSV file to bulk import device configurations |
| :------------: | :--------------------------------------------------------------: |
|  Precondition  |         Valid CSV file with device metadata is prepared          |
| Post condition |       Devices are registered and settings applied in bulk        |
|     Step#      |                           Description                            |
|       1        | Operator clicks "Import Devices" in the zone configuration page  |
|       2        |        Uploads CSV file and previews the list of devices         |
|       3        | Maps CSV fields to system fields (e.g., serial, type, lat/long)  |
|       4        |               System validates and imports devices               |
|       5        |  Operator verifies successful entries and adjusts if necessary   |

### Use Case 3, UC3: Monitoring a Critical Event

| Actors Involved  |                               Viewer, Analyst                               |
| :--------------: | :-------------------------------------------------------------------------: |
|   Precondition   |             Sensor data must exist for the selected time frame              |
|  Post condition  |                Report generated and shared with stakeholders                |
| Nominal Scenario |  Viewer generates summary report and shares it with municipal authorities   |
|     Variants     | Different stakeholders (e.g., private firm, university) may receive reports |
|    Exceptions    |                    Missing data, report generation error                    |

#### Scenario 3.1: Viewer detects abnormal data

|  Scenario 3.1  | Viewer accesses abnormal environmental data related to heavy rainfall |
| :------------: | :-------------------------------------------------------------------: |
|  Precondition  |        A critical event alert has been triggered by the system        |
| Post condition |  Data has been reviewed and passed to analyst for further inspection  |
|     Step#      |                              Description                              |
|       1        |                      Viewer logs into GeoControl                      |
|       2        |                   Selects relevant monitoring zone                    |
|       3        |           Observes dashboard data (rainfall, soil moisture)           |
|       4        |             Notices significant spike in moisture levels              |
|       5        |    Escalates issue to Analyst via internal messaging or alert flag    |

#### Scenario 3.2: Analyst investigates event and compiles report

|  Scenario 3.2  | Analyst reviews the anomaly and prepares a report for stakeholders |
| :------------: | :----------------------------------------------------------------: |
|  Precondition  |                   Viewer has escalated the alert                   |
| Post condition |          Report compiled and delivered to response teams           |
|     Step#      |                            Description                             |
|       1        |    Analyst reviews recent time-series graph of sensor readings     |
|       2        |              Correlates values with weather forecasts              |
|       3        |            Tags the event as “potential landslide risk”            |
|       4        |    Generates report including data graphs and expert commentary    |
|       5        |    Shares report with municipality/emergency services via email    |

### Use Case 4, UC4: Performing Historical Data Analysis

| Actors Involved  |                            Analyst, Data Scientist                            |
| :--------------: | :---------------------------------------------------------------------------: |
|   Precondition   |        System must store historical sensor data for the selected zone         |
|  Post condition  |          Cleaned dataset extracted and used in third-party analysis           |
| Nominal Scenario | Analyst exports and cleans data, then imports it into external tool for study |
|     Variants     |   Analysis may involve different sensors (humidity, temperature, pressure)    |
|    Exceptions    |                 Missing data, corrupted exports, API failure                  |

#### Scenario 4.1: Exporting historical data

|  Scenario 4.1  | Analyst exports 5 years of temperature data for climate analysis |
| :------------: | :--------------------------------------------------------------: |
|  Precondition  |     Sensors have been operating for the selected date range      |
| Post condition |             Data exported and saved in usable format             |
|     Step#      |                           Description                            |
|       1        |                    Analyst logs into platform                    |
|       2        |           Navigates to “Data Export” under chosen zone           |
|       3        |   Selects sensor type: temperature, and date range: 2019–2024    |
|       4        |              Filters out failed or missing entries               |
|       5        |             Downloads cleaned dataset in CSV format              |

#### Scenario 4.2: Data scientist analyzes trends externally

|  Scenario 4.2  |        Data scientist models temperature trends using external tools        |
| :------------: | :-------------------------------------------------------------------------: |
|  Precondition  |                        Cleaned dataset is available                         |
| Post condition |                         Analytical results prepared                         |
|     Step#      |                                 Description                                 |
|       1        |               Imports data into Jupyter notebook with Python                |
|       2        | Uses statistical libraries (e.g., pandas, matplotlib) to visualize patterns |
|       3        |               Applies regression to detect long-term changes                |
|       4        |                 Summarizes findings in a scientific report                  |
|       5        |            Shares insights with GeoControl and funding agencies             |

### Use Case 5, UC5: Generating and Sharing Periodic Reports

| Actors Involved  |                               Viewer, Analyst                               |
| :--------------: | :-------------------------------------------------------------------------: |
|   Precondition   |             Sensor data must exist for the selected time frame              |
|  Post condition  |                Report generated and shared with stakeholders                |
| Nominal Scenario |  Viewer generates summary report and shares it with municipal authorities   |
|     Variants     | Different stakeholders (e.g., private firm, university) may receive reports |
|    Exceptions    |                    Missing data, report generation error                    |

#### Scenario 5.1: Creating a PDF report

|  Scenario 5.1  |   Viewer generates quarterly report for protected mountain zone    |
| :------------: | :----------------------------------------------------------------: |
|  Precondition  |            Complete sensor data exists for the quarter             |
| Post condition |                        PDF report exported                         |
|     Step#      |                            Description                             |
|       1        |                 Viewer accesses “Reports” section                  |
|       2        | Chooses zone, date range, and sensor types (humidity, air quality) |
|       3        |     Platform auto-generates summary graphs and key statistics      |
|       4        |             Adds notes explaining seasonal variations              |
|       5        |                   Exports document in PDF format                   |

#### Scenario 5.2: Sharing report with stakeholders

|  Scenario 5.2  | Report is shared with public administration and archived internally |
| :------------: | :-----------------------------------------------------------------: |
|  Precondition  |                Report file is available in platform                 |
| Post condition |                    Stakeholders receive document                    |
|     Step#      |                             Description                             |
|       1        |          Viewer emails report to municipality contact list          |
|       2        |          Uploads copy to internal “Reports Archive” module          |
|       3        |              Logs activity in system for traceability               |
|       4        |                  Stakeholders acknowledge receipt                   |

### Use Case 6, UC6: Managing User Permissions

|      Actors      |                            Involved Admin                             |
| :--------------: | :-------------------------------------------------------------------: |
|   Precondition   |           Admin must have system privileges to manage users           |
|  Post condition  |    New user account created or modified with correct access rights    |
| Nominal Scenario |   Admin adds a new staff member and assigns them to specific zones    |
|     Variants     |      User roles updated, access revoked, or bulk import of users      |
|    Exceptions    | Email delivery failure, permission misconfiguration, user duplication |

#### Scenario 6.1: Adding a new user with limited zone access

|  Scenario 6.1  | Admin creates a new Operator user restricted to selected zones |
| :------------: | :------------------------------------------------------------: |
|  Precondition  |       Staff member has been onboarded and role confirmed       |
| Post condition | User receives login credentials and access is correctly scoped |
|     Step#      |                          Description                           |
|       1        |                   Admin logs into GeoControl                   |
|       2        |                    Opens “User Management”                     |
|       3        | Creates new user profile with name, email, and role: Operator  |
|       4        |               Selects zones the user can access                |
|       5        |          System sends email with password setup link           |

#### Scenario 6.2: Updating existing user permissions

|  Scenario 6.2  |      Admin updates an Analyst’s role to Admin due to promotion      |
| :------------: | :-----------------------------------------------------------------: |
|  Precondition  |                     User account already exists                     |
| Post condition | Updated role grants admin-level access and is reflected system-wide |
|     Step#      |                             Description                             |
|       1        |          Admin finds user profile under “User Management”           |
|       2        |                 Changes role from Analyst to Admin                  |
|       3        |              Updates access scope to include all zones              |
|       4        |                Saves changes and logs update action                 |

#### Scenario 6.3: Revoking access for a departing employee

|  Scenario 6.3  | Admin disables an account due to departure of Operator |
| :------------: | :----------------------------------------------------: |
|  Precondition  |           Operator has left the organization           |
| Post condition |      Account is deactivated and no longer usable       |
|     Step#      |                      Description                       |
|       1        |                Admin searches user list                |
|       2        |           Selects the relevant user account            |
|       3        |        Clicks “Deactivate” and confirms action         |
|       4        |             User loses access immediately              |

### Use Case 7, UC7: Detecting and Responding to a Data Anomaly

|      Actors      |                            Involved Analyst                             |
| :--------------: | :---------------------------------------------------------------------: |
|   Precondition   |          Sensors are streaming data and accessible to analysts          |
|  Post condition  |      Anomaly logged and corrected (or flagged for further review)       |
| Nominal Scenario | Analyst notices a spike in sensor values, flags it, and escalates issue |
|     Variants     |    Data corrected remotely, anomaly confirmed as real, auto-flagging    |
|    Exceptions    |             False alarm, analyst overlooks critical anomaly             |

#### Scenario 7.1: Manual anomaly detection and flagging

|  Scenario 7.1  |       Analyst observes data inconsistency in dashboard        |
| :------------: | :-----------------------------------------------------------: |
|  Precondition  |          Sensor data visible on analytics dashboard           |
| Post condition |        Anomaly flagged and logged into issue tracking         |
|     Step#      |                          Description                          |
|       1        |          Analyst logs in and views time-series graph          |
|       2        |       Notices sharp deviation in humidity sensor values       |
|       3        |            Checks adjacent sensors for validation             |
|       4        | Marks the reading as anomalous and flags it for investigation |
|       5        |              Enters a report into issue tracker               |

#### Scenario 7.2: Dispatching field team to investigate

|  Scenario 7.2  |    Faulty sensor inspection initiated by Analyst     |
| :------------: | :--------------------------------------------------: |
|  Precondition  |        Anomaly has been flagged and confirmed        |
| Post condition |             Sensor replaced or repaired              |
|     Step#      |                     Description                      |
|       1        |       Analyst notifies maintenance supervisor        |
|       2        |      Field staff dispatched to sensor location       |
|       3        | Technicians check hardware and environmental factors |
|       4        |              Faulty component replaced               |
|       5        |           Issue closed in tracking system            |

#### Scenario 7.3: System-generated alert and auto-flagging

|  Scenario 7.3  |      Platform automatically detects outlier and notifies user      |
| :------------: | :----------------------------------------------------------------: |
|  Precondition  |                  Alert thresholds are configured                   |
| Post condition |                    Alert reviewed and validated                    |
|     Step#      |                            Description                             |
|       1        |          Sensor data exceeds configured anomaly threshold          |
|       2        |              Alert generated and visible in dashboard              |
|       3        |           Analyst receives notification and investigates           |
|       4        | If valid, data confirmed as extreme event; else flagged as anomaly |

### Use Case 8, UC8: External Collaboration and Data Sharing

| Actors Involved  |                       Analyst, External Consultant                        |
| :--------------: | :-----------------------------------------------------------------------: |
|   Precondition   |       External data request has been reviewed and approved by Admin       |
|  Post condition  |    Consultant gains temporary access and performs independent analysis    |
| Nominal Scenario | Analyst shares data with a university researcher under a controlled scope |
|     Variants     |             Multi-institution collaboration, API-based access             |
|    Exceptions    |         Data access misuse, expired account reactivation request          |

#### Scenario 8.1: Admin grants temporary access

|  Scenario 8.1  |            Admin responds to external research request            |
| :------------: | :---------------------------------------------------------------: |
|  Precondition  |            A valid external request has been submitted            |
| Post condition |         Consultant account created with expiration policy         |
|     Step#      |                            Description                            |
|       1        |         Admin reviews request from university researcher          |
|       2        |             Creates temporary read-only user profile              |
|       3        | Assigns access to specific datasets (e.g., rainfall, temperature) |
|       4        |           Sets account expiration date (e.g., 30 days)            |
|       5        |               Sends login credentials to consultant               |

#### Scenario 8.2: Consultant accesses and uses the data

|  Scenario 8.2  |      Researcher logs in and downloads relevant data       |
| :------------: | :-------------------------------------------------------: |
|  Precondition  |                     Account is active                     |
| Post condition |            Data exported and used in research             |
|     Step#      |                        Description                        |
|       1        |             Consultant logs into the platform             |
|       2        |        Filters data by time range and sensor type         |
|       3        |             Exports CSV for offline analysis              |
|       4        | Uses third-party software for modeling and interpretation |
|       5        |         Shares outcomes with the local community          |

#### Scenario 8.3: Account expiration and data hand-off

|  Scenario 8.3  |   Consultant’s access expires and data is archived   |
| :------------: | :--------------------------------------------------: |
|  Precondition  |         Temporary access period has elapsed          |
| Post condition |     Access revoked and findings shared securely      |
|     Step#      |                     Description                      |
|       1        |       System auto-disables consultant account        |
|       2        |   Analyst ensures results are archived internally    |
|       3        | Public summary shared if research is publicly funded |
|       4        |         Access logs reviewed for compliance          |

---

### Use Case 9, UC9: Archiving Inactive Networks (I mean we're not interested in monitoring an area anymore)

| Actors Involved  |             Admin              |
| :--------------: | :----------------------------: |
|   Precondition   | A network is no longer active  |
|  Post condition  | Network is archived and hidden |
| Nominal Scenario |          Scenario 9.1          |
|     Variants     |               –                |
|    Exceptions    |          Scenario 9.2          |

#### Scenario 9.1:

|  Scenario 9.1  |               Admin archives an outdated sensor network                |
| :------------: | :--------------------------------------------------------------------: |
|  Precondition  |          Admin is authenticated and viewing network details.           |
| Post condition |     Network is marked archived and removed from active dashboards.     |
|     Step#      |                              Description                               |
|       1        |              Admin selects an inactive network from list               |
|       2        |            System prompts to confirm archiving the network             |
|       3        |            Admin confirms and system changes network status            |
|       4        | Archived network is no longer visible on dashboard but still queryable |

#### Scenario 9.2:

- Archiving fails because some linked devices are still actively transmitting data

---

### Use Case 10, UC10: Reconfiguring Device Settings

| Actors Involved  |             Operator              |
| :--------------: | :-------------------------------: |
|   Precondition   |   Device is deployed and online   |
|  Post condition  | Settings are successfully updated |
| Nominal Scenario |           Scenario 10.1           |
|     Variants     |                 –                 |
|    Exceptions    |           Scenario 10.2           |

#### Scenario 10.1:

| Scenario 10.1  |         Operator adjusts data collection interval         |
| :------------: | :-------------------------------------------------------: |
|  Precondition  |      Operator is authenticated and device is online       |
| Post condition | Device begins operating with new configuration parameters |
|     Step#      |                        Description                        |
|       1        |      Operator selects a device from the device list       |
|       2        |   Operator changes sampling interval from 5 to 15 mins    |
|       3        |       System sends update to device and confirms it       |

#### Scenario 10.2:

- Configuration update fails because the device is currently unresponsive

---

### Use Case 11, UC11: Reviewing Activity Logs

| Actors Involved  |            Admin            |
| :--------------: | :-------------------------: |
|   Precondition   |     System has log data     |
|  Post condition  | Admin accesses user actions |
| Nominal Scenario |        Scenario 11.1        |
|     Variants     |              –              |
|    Exceptions    |        Scenario 11.2        |

#### Scenario 11.1:

| Scenario 11.1  |        Admin views user activity history        |
| :------------: | :---------------------------------------------: |
|  Precondition  |        Admin is logged in and has access        |
| Post condition |  Admin can see and download user activity data  |
|     Step#      |                   Description                   |
|       1        |           Admin opens the log viewer            |
|       2        | Admin searches for actions from a specific user |
|       3        |  Admin filters and downloads the log if needed  |

#### Scenario 11.2:

- Log download fails due to incomplete data or corruption

### Use Case 12, UC12: Generating API Token

| Actors Involved  |          Admin          |
| :--------------: | :---------------------: |
|   Precondition   | Admin must be logged in |
|  Post condition  | API token is generated  |
| Nominal Scenario |      Scenario 12.1      |
|    Exceptions    |      Scenario 12.2      |

#### Scenario 12.1:

| Scenario 12.1  |   Admin generates a new API token for external integration   |
| :------------: | :----------------------------------------------------------: |
|  Precondition  |   Admin is authenticated and has the necessary permissions   |
| Post condition |   A new API token is generated and can be used externally    |
|     Step#      |                         Description                          |
|       1        |      Admin requests the generation of a new API token.       |
|       2        | The system processes the request and creates a unique token. |
|       3        |  Admin receives the generated token and stores it securely.  |

#### Scenario 12.2:

- Token generation fails due to an internal error (e.g., system timeout or invalid parameters).

---

### Use Case 13, UC13: Revoking API Token

| Actors Involved  |                    Admin                     |
| :--------------: | :------------------------------------------: |
|   Precondition   | Admin must be logged in and token must exist |
|  Post condition  | The token is invalidated and cannot be used  |
| Nominal Scenario |                Scenario 13.1                 |
|    Exceptions    |                Scenario 13.2                 |

#### Scenario 13.1:

| Scenario 13.1  |               Admin revokes an active API token                |
| :------------: | :------------------------------------------------------------: |
|  Precondition  |              Admin has the token's ID or details               |
| Post condition | The token is invalidated and cannot be used in future requests |
|     Step#      |                          Description                           |
|       1        |        Admin initiates the revocation of an API token.         |
|       2        |  The system processes the request and invalidates the token.   |
|       3        |   Admin is informed that the token is successfully revoked.    |

#### Scenario 13.2:

- Token revocation fails due to an internal issue, such as system failure or network connectivity problems.

---

### Use Case 14, UC14: Refreshing API Token

| Actors Involved  |                             Admin                             |
| :--------------: | :-----------------------------------------------------------: |
|   Precondition   | Admin must have an active API token and refresh token enabled |
|  Post condition  |     The API token is refreshed with a new expiration time     |
| Nominal Scenario |                         Scenario 14.1                         |
|    Exceptions    |                         Scenario 14.2                         |

#### Scenario 14.1:

| Scenario 14.1  |                        Admin refreshes an expired API token                        |
| :------------: | :--------------------------------------------------------------------------------: |
|  Precondition  |       Admin has a valid refresh token and the current API token has expired        |
| Post condition |            A new API token is generated with an updated expiration time            |
|     Step#      |                                    Description                                     |
|       1        |                     Admin initiates the token refresh request.                     |
|       2        | The system checks the validity of the refresh token and generates a new API token. |
|       3        |           Admin receives the refreshed token with a new expiration time.           |

#### Scenario 14.2:

- Token refresh fails due to an issue such as an expired refresh token or a mismatch between the tokens.

---

### Use Case 15, UC15: Authenticating Using Token

| Actors Involved  |                 End User (Client)                 |
| :--------------: | :-----------------------------------------------: |
|   Precondition   | Client must possess a valid authentication token  |
|  Post condition  | Client is granted access to the system's features |
| Nominal Scenario |                   Scenario 15.1                   |
|    Exceptions    |                   Scenario 15.2                   |

#### Scenario 15.1:

| Scenario 15.1  |                         Client authenticates using a valid API token                          |
| :------------: | :-------------------------------------------------------------------------------------------: |
|  Precondition  |                        Client has a valid API token for authentication                        |
| Post condition |         The system authenticates the client and grants access to requested resources          |
|     Step#      |                                          Description                                          |
|       1        |                 Client sends the API token in the request for authentication.                 |
|       2        |                 The system validates the token by checking its authenticity.                  |
|       3        | If valid, the system grants access to the client and provides the requested data or services. |

#### Scenario 15.2:

- Authentication fails due to invalid token (expired, malformed, or tampered token). The system returns an error or prompts the client to reauthenticate.

---

### Use Case 16, UC16: User Authentication

| Actors Involved  |            User            |
| :--------------: | :------------------------: |
|   Precondition   | User has valid credentials |
|  Post condition  |   Bearer token is issued   |
| Nominal Scenario |       Scenario 16.1        |
|    Exceptions    |       Scenario 16.2        |

#### Scenario 16.1:

| Scenario 16.1  |        User authenticates and receives a token        |
| :------------: | :---------------------------------------------------: |
|  Precondition  |       User provides valid username and password       |
| Post condition |         A bearer token is issued to the user          |
|     Step#      |                      Description                      |
|       1        |            User submits login credentials             |
|       2        |               System checks credentials               |
|       3        | System issues a token if authentication is successful |

#### Scenario 16.2:

- Authentication fails due to invalid credentials

---

### Use Case 17, UC17: Retrieving All Users

| Actors Involved  |           Admin           |
| :--------------: | :-----------------------: |
|   Precondition   |  Admin is authenticated   |
|  Post condition  | List of users is returned |
| Nominal Scenario |       Scenario 17.1       |
|    Exceptions    |       Scenario 17.2       |

#### Scenario 17.1:

| Scenario 17.1  |    Admin retrieves all users     |
| :------------: | :------------------------------: |
|  Precondition  |        Admin is logged in        |
| Post condition |  System provides list of users   |
|     Step#      |           Description            |
|       1        | Admin requests all user records  |
|       2        | System returns the list of users |

#### Scenario 17.2:

- Action fails due to insufficient permissions

---

### Use Case 18, UC18: Creating a New User

| Actors Involved  |         Admin          |
| :--------------: | :--------------------: |
|   Precondition   | Admin is authenticated |
|  Post condition  | A new user is created  |
| Nominal Scenario |     Scenario 18.1      |
|    Exceptions    |     Scenario 18.2      |

#### Scenario 18.1:

| Scenario 18.1  |       Admin creates a new user       |
| :------------: | :----------------------------------: |
|  Precondition  | Admin provides required user details |
| Post condition |  A new user is added to the system   |
|     Step#      |             Description              |
|       1        |    Admin enters user information     |
|       2        |  System checks and stores new user   |

#### Scenario 18.2:

- User creation fails due to username already being in use

---

### Use Case 19, UC19: Retrieving a Specific User

| Actors Involved  |         Admin          |
| :--------------: | :--------------------: |
|   Precondition   | Admin is authenticated |
|  Post condition  | User info is returned  |
| Nominal Scenario |     Scenario 19.1      |
|    Exceptions    |     Scenario 19.2      |

#### Scenario 19.1:

| Scenario 19.1  | Admin views a specific user's details |
| :------------: | :-----------------------------------: |
|  Precondition  |    Admin knows the target username    |
| Post condition |      System returns user details      |
|     Step#      |              Description              |
|       1        |  Admin searches for a specific user   |
|       2        |  System returns the user information  |

#### Scenario 19.2:

- The user is not found in the system

---

### Use Case 20, UC20: Deleting a User

| Actors Involved  |         Admin          |
| :--------------: | :--------------------: |
|   Precondition   | Admin is authenticated |
|  Post condition  |    User is removed     |
| Nominal Scenario |     Scenario 20.1      |
|    Exceptions    |     Scenario 20.2      |

#### Scenario 20.1:

| Scenario 20.1  |       Admin deletes a user        |
| :------------: | :-------------------------------: |
|  Precondition  |   The user exists in the system   |
| Post condition |  User is deleted from the system  |
|     Step#      |            Description            |
|       1        | Admin requests deletion of a user |
|       2        |      System removes the user      |

#### Scenario 20.2:

- Deletion fails because the user does not exist

---

# Glossary

\<use UML class diagram to define important terms, or concepts in the domain of the application, and their relationships>

\<concepts must be used consistently all over the document, ex in use cases, requirements etc>

# System Design

\<describe here system design>

\<must be consistent with Context diagram>
![Context diagram](/doc/images/SystemDiagram.png)

# Deployment Diagram

\<describe here deployment diagram >
![Deployment Diagram](/doc/images/DeploymentDiagram.png)
