# Project Estimation part 2



Goal of this document is to compare actual effort and size of the project, vs the estimates made in task1.

## Computation of size

To compute the lines of code use cloc    
To install cloc:  
           `npm install -g cloc`   
On Windows, also a perl interpreter needs to be installed. You find it here https://strawberryperl.com/  
To run cloc  
           `cloc <directory containing ts files> --include-lang=TypeScript`  
As a result of cloc collect the *code* value (rightmost column of the result table)  
        

Compute two separate values of size  
-LOC of production code     `cloc <Geocontrol\src> --include-lang=TypeScript`  
-LOC of test code      `cloc <GeoControl\test> --include-lang=TypeScript`  


## Computation of effort 

The total effort is 196 hours, divided as follows:
-Requirement engineering: 31
-Design: 0
-Coding: 75
-Unit testing: 35
-Integration: 33
-Acceptance: 5
-Containerization: 0
-Management: 17

## Computation of productivity

productivity = ((LOC of production code)+ (LOC of test code)) / effort

The productivity is computed as follows:
productivity = ((2326) + (6768)) / 196 = 46.398

## Comparison

For the "test code size" we decided to count only the lines of code that the group wrote, excluding test/e2e/acceptance tests. (11194-4426=6768)

|                                        | Estimated (end of task 1) | Actual (june 7, end of task 3)|
| -------------------------------------------------------------------------------- | -------- |----|
| production code size | unknown  | 2326 |
| test code size | unknown | 6768 |
| total size  | 2250 | 9094 |
| effort | 220 | 196 |
| productivity  | 10 loc / hour |46 loc / hour|

The estimated effort via decomposition technique is a little higher than the actual effort (delta = 24 hours) as we expected, since we used a conservative approach during estimation.
For the total size we have a significant discrepancy in the actual value vs the estimated one. This is due to the fact that in the estimated one we neglected the test size.



