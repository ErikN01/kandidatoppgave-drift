# Log Analysis Tool

A simple log analysis tool built with JavaScript and Node.js.

## What It Does

The script reads an access log and generates a report containing:

- Total number of requests
- Number of unreadable log lines
- Total 4xx and 5xx errors
- Error statistics per hour
- Notable periods with unusually high error counts
- Top 10 most requested endpoints

Numeric IDs in endpoint URLs are grouped together to make the results easier to read.

## Requirements

- Node.js

## How to Run

Clone the repository:

```bash
git clone https://github.com/ErikN01/kandidatoppgave-drift.git
cd kandidatoppgave-drift
```

Place the log files inside a folder named `logs`.

Run the analysis:

```bash
node analyze.js
```

You can also specify a different log file:

```bash
node analyze.js logs/access.log
```

## Project Structure

```text
kandidatoppgave-drift/
├── logs/
│   ├── access.log
│   └── app.log
├── analyze.js
├── Dockerfile
├── AVVIK.md
├── REFLEKSJON.md
└── README.md
```

## Limitations

- The script expects the access log to follow a specific format.
- Lines that do not match the expected format are counted as unreadable.
- The notable period threshold is set to 20 errors per hour.
- The analysis focuses on access logs. Application logs are reviewed separately to investigate incidents.

## Tools Used

- JavaScript
- Node.js
- Git and GitHub
- Docker