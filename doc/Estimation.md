# Project Estimation

Date: 15-04-2025

Version: V1

# Estimation approach

Consider the GeoControl project as described in the swagger, assume that you are going to develop the project INDEPENDENT of the deadlines of the course, and from scratch

# Estimate by size

###

|                                                                                                         | Estimate |
|---------------------------------------------------------------------------------------------------------|----------|
| NC = Estimated number of classes to be developed                                                        | 15       |
| A = Estimated average size per class, in LOC                                                            | 150      |
| S = Estimated size of project, in LOC (= NC \* A)                                                       | 2250     |
| E = Estimated effort, in person hours (here use productivity 10 LOC per person hour)                    | 225      |
| C = Estimated cost, in euro (here use 1 person hour cost = 30 euro)                                     | 6750     |
| Estimated calendar time, in calendar weeks (Assume team of 4 people, 8 hours per day, 5 days per week ) | 1 week   |

# Estimate by product decomposition

###

| component name       | Estimated effort (person hours) |
|----------------------|---------------------------------|
| requirement document | 25                              |
| design document      | 10                              |
| code                 | 70                              |
| unit tests           | 50                              |
| api tests            | 30                              |
| management documents | 20                              |

# Estimate by activity decomposition

###

| Activity name                            | Estimated effort (person hours) |
|------------------------------------------|---------------------------------|
| Understand API                           | 10                              |
| Develop documentation                    | 30                              |
| Review documentation                     | 5                               |
| Analyse provided codebase                | 15                              |
| Task breakdown and assignment            | 10                              |
| Write code and tests                     | 90                              |
| First code Review                        | 5                               |
| Fix code according to new tests provided | 15                              |
| Final code review                        | 10                              |
| Containerization                         | 30                              |



###
In the following Gantt chart we considered days of 8 working hours (08:00 am-12:00 am, 01:00 pm - 05:00 pm), 5 days per week. The total duration of the project is 27.5 days, that is equivalent to 6.9 days in person hours.

![Gantt Chart](/doc/images/Gantt_chart.png)

# Summary
All three estimation methods produce similar result, however we can notice a higher estimation using the estimation by size approach. In fact, we used a conservative approach during LOC estimation, since is difficult to know in advance which libraries we are going to use.

|                                    | Estimated effort | Estimated duration |
|------------------------------------|------------------|--------------------|
| estimate by size                   | 225 person hours | 1 week             |
| estimate by product decomposition  | 205 person hours | 6.5 days           |
| estimate by activity decomposition | 220 person hours | 6.9 days           |
