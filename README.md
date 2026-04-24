# Bajaj-Quiz-solver
A Node.js script that polls a quiz API 10 times, deduplicates events, and submits a final leaderboard.

Project Structure
quiz-project/
├── quiz-solver.js
└── README.md

Prerequisites

Node.js v18 or above (fetch is built-in, no packages needed)
Internet connection
Your registration number


Setup

Download or copy quiz-solver.js into a folder called quiz-project
Open the file and replace the reg number on line 2:

jsconst REG_NO = "2024CS101"; // replace this with your actual reg number

How to Run
Open the terminal inside the project folder and run:
bashnode quiz-solver.js

The script takes around 45 seconds to complete because of the mandatory 5 second delay between each poll.


What the Script Does
StepDescription1Polls /quiz/messages 10 times with poll values 0 to 92Waits 5 seconds between each poll (mandatory)3Deduplicates events using roundId + participant as key4Aggregates total score per participant5Sorts leaderboard by total score (highest first)6Submits leaderboard once to /quiz/submit

Deduplication Logic
The same event can appear across multiple polls. To avoid counting it twice, each event is tracked using a unique key:
key = roundId + "_" + participant
example: "R1_Alice"
If the same key appears again in a later poll, it is skipped.

Expected Output
polling 0...
waiting 5 seconds...
polling 1...
waiting 5 seconds...
...
polling 9...

leaderboard:
  1. Alice - 120
  2. Bob - 95
  3. Charlie - 80
grand total: 295

submitting...
result: { isCorrect: true, isIdempotent: true, submittedTotal: 295, expectedTotal: 295, message: 'Correct!' }

Common Errors
Cannot find module error

Make sure you are inside the quiz-project folder before running the command
In VS Code: File → Open Folder → select quiz-project → open terminal → run node quiz-solver.js

Wrong total / isCorrect: false

Make sure your reg number is correct
Do not run the script multiple times simultaneously
The deduplication key must be roundId + participant exactly


API Reference
MethodEndpointDescriptionGET/quiz/messages?regNo=&poll=Fetch events for a given poll index (0–9)POST/quiz/submitSubmit the final leaderboard (only once)
Base URL: https://devapigw.vidalhealthtpa.com/srm-quiz-task

Notes

Do not skip any poll value (must go 0 to 9)
Do not submit more than once
The 5 second delay between polls is mandatory as per the assignment
