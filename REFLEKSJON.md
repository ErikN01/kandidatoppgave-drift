# Reflection

## 1. What I Learned

During this case, I learned about analysis and how application logs can be used to find problems in a system. I also learned how to use JavaScript and Node.js to read log files, find information, and identify unusual error patterns. 

One important thing, I learned how the system availability can be affected by a configuration change. In this case, the reduction of the database connection pool caused requests to time out or fail. 

## 2. How I Worked

During the case, I worked step by step. First I read and analyzed the access log, then, I used documentation and AI tools when I needed help understanding certain concepts, finding the right function and solving the problem 

I tested the script along the way and verified the output against the log files to be sure the results were correct


## 3. What I Would Improve

With more time, I would improve the report by adding more detail to the response time analysis and a better automatic detection unusual activity.

I would add automated tests and a CI pipeline to verify the script works correctly when new changes are made.

Finally, I would test the Javascrip solution in a separate environment and improve the docker setup