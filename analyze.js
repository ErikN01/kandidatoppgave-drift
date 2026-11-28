const fs = require("fs");

// Read the access log
const logFile = process.argv[2] || "logs/access.log";

let logContent;

try {
    logContent = fs.readFileSync(logFile, "utf8");
} catch (error) {
    console.error("Error: Could not read log file:", logFile);
    process.exit(1);
}

// Split the log into separate lines
const lines = logContent.split(/\r?\n/).filter(Boolean);

// Display basic information
console.log("===== LOG ANALYSIS =====");
console.log("Total lines:", lines.length);


// Check which lines have a valid log format
const logPattern = /^(\S+) \S+ \S+ \[([^\]]+)\] "([A-Z]+) (\S+) HTTP\/[\d.]+" (\d{3}) \S+ "([^"]*)" "([^"]*)" rt=(\d+(?:\.\d+)?)$/;
const validLines = lines.filter(line => logPattern.test(line));
const unreadableLines = lines.length - validLines.length;

// Display results
console.log("Readable lines:", validLines.length);
console.log("Unreadable lines:", unreadableLines);

// Extract request information
const requests = validLines.map(line => {
    const match = line.match(logPattern);

    return {
        timestamp: match[2],
        status: Number(match[5]),
        endpoint: match[4],
        responseTime: Number(match[8])
    };
});

// Count total requests
console.log("Total requests:", requests.length);
// Calculate average response time
const totalResponseTime = requests.reduce(
    (sum, request) => sum + request.responseTime,
    0
);

const averageResponseTime = totalResponseTime / requests.length;

console.log("Average response time:", averageResponseTime.toFixed(3), "seconds");

// Count HTTP errors
const clientErrors = requests.filter(req => req.status >= 400 && req.status < 500).length;
const serverErrors = requests.filter(req => req.status >= 500 && req.status < 600).length;

console.log("Total errors:", clientErrors + serverErrors);
console.log("Client errors (4xx):", clientErrors);
console.log("Server errors (5xx):", serverErrors);

// Count errors for each hour
const hourlyErrors = {};

requests.forEach(request => {
    const hour = request.timestamp.substring(12, 14);

    if (!hourlyErrors[hour]) {
        hourlyErrors[hour] = { "4xx": 0, "5xx": 0 };
    }

    if (request.status >= 400 && request.status < 500) {
        hourlyErrors[hour]["4xx"]++;
    }

    if (request.status >= 500 && request.status < 600) {
        hourlyErrors[hour]["5xx"]++;
    }
});

// Display hourly errors
console.log("\n===== HOURLY ERRORS =====");

for (const hour of Object.keys(hourlyErrors).sort()) {
    console.log(
        `${hour}:00 | 4xx: ${hourlyErrors[hour]["4xx"]} | 5xx: ${hourlyErrors[hour]["5xx"]}`
    );
}

// Highlight hours with unusually high error counts
console.log("\n===== NOTABLE PERIODS =====");

for (const hour of Object.keys(hourlyErrors).sort()) {
    const totalErrors =
        hourlyErrors[hour]["4xx"] + hourlyErrors[hour]["5xx"];

    if (totalErrors >= 20) {
        console.log(`${hour}:00 - ${totalErrors} errors`);
    }
}

// Group requests by endpoint
function normalizeEndpoint(endpoint) {
    return endpoint
        .split("?")[0]
        .replace(/\/\d+(?=\/|$)/g, "/{id}");
}

const endpointCounts = {};

requests.forEach(request => {
    // Skip requests without an endpoint
    if (!request.endpoint) return;

    const endpoint = normalizeEndpoint(request.endpoint);

    endpointCounts[endpoint] = (endpointCounts[endpoint] || 0) + 1;
});


const topEndpoints = Object.entries(endpointCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

console.log("\n===== TOP 10 ENDPOINTS =====");

topEndpoints.forEach(([endpoint, count], index) => {
    console.log(`${index + 1}. ${endpoint}: ${count}`);
});