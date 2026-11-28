# Incident Report – API Service Disruption

## 1. Incident Summary

On November 18, 2026, the API service experienced increased errors after a new version (v2.14.0) was deployed. The database connection pool was reduced from 20 to 5 connections, which caused the connection pool to become exhausted.

## 2. Timeline

| Time | Event |
|---|---|
| 13:58 | API v2.14.0 deployed |
| 13:59 | Database connection pool reduced from 20 to 5 |
| 14:03 | First major errors appeared |
| 14:21 | Alert triggered due to high error rate |
| 14:39 | Rollback requested |
| 14:46 | Previous API version v2.13.2 started with pool size 20 |
| 14:52 | Error rate returned below 5% |
| 14:55 | 1,284 scans reprocessed, 0 lost |

## 3. Impact

During the incident, API requests failed or experienced delays. The access log recorded 126 server errors (5xx) during the 14:00 hour.

The scan workers also experienced problems processing jobs. The retry queue successfully processed 1,284 scans after the rollback, with no data loss reported in the logs.

## 4. Root Cause

The likely root cause was an incorrect database connection pool configuration introduced during the deployment of API v2.14.0.

The pool size was reduced from 20 to 5 connections. Under normal workload, this was not enough to handle incoming requests. Connections became occupied, and that caused requests to wait and eventually time out.

## 5. Actions Taken

- The issue was detected through error monitoring.
- The team requested a rollback to API v2.13.2.
- The database connection pool was restored to 20.
- The retry queue was processed after the service recovered.
- Monitoring confirmed that the error rate returned below 5%.

## 6. Preventive Actions

- Test configuration changes before deploying to production.
- Perform load testing to verify database connection pool settings.
- Monitor database connection usage and waiting requests.
- Use gradual deployments to reduce the risk of major incidents.
- Keep a documented rollback procedure.
- Verify that background jobs and retry queues are processed after recovery.

## 7. Incident Classification

- **Category:** Availability
- **Severity:** High
- **Affected service:** API
- **Status:** Resolved
- **Data loss:** None reported
- **Root cause:** Incorrect database connection pool configuration