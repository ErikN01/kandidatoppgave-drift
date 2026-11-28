# Log Analysis Tool

A simple log analysis tool built with JavaScript and Node.js.

## What It Does

The script reads an access log and generates a report containing:

- Total number of requests
- Number of unreadable log lines
- Total 4xx and 5xx errors
- Error statistics per hour
- Average response time
- Notable periods with high error counts
- Top 10 most requested endpoints

Numeric IDs in endpoint URLs are grouped together to make the results easier to read.

## Requirements

- Node.js
- Docker (optional)

## How to Run

Place the log files inside a folder named `logs`.

Run the analysis using Node.js:

```bash
node analyze.js
```

You can also specify a different log file:

```bash
node analyze.js logs/access.log
```

## Run with Docker

Build the Docker image:

```bash
docker build -t loggrapport .
```

Run the analysis on Linux/macOS:

```bash
docker run --rm -v "$(pwd)/logs:/logs" loggrapport /logs/access.log
```

Run the analysis on Windows PowerShell:

```powershell
docker run --rm -v "${PWD}/logs:/logs" loggrapport /logs/access.log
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
- Application logs are reviewed separately to investigate incidents.

## Tools Used

- JavaScript
- Node.js
- Docker
- Git and GitHub