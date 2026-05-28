// 50 DBMS Questions: Mixed pattern — Q1=Query, Q2=Theory, Q3=Theory, Q4=Query, Q5=Theory, Q6=Theory...
// Pattern: 1 Query, 2 Theory repeated (approx)
const DBMS_QUESTIONS = [
  // Q1 — SQL Query
  {
    id:1, type:"query",
    q: "What is the output of the following SQL query?\n\nSELECT COUNT(*) FROM Students WHERE Marks > 60;",
    opts:["Counts all students","Counts students with marks greater than 60","Counts students with marks equal to 60","Returns NULL if no match"],
    ans:1, explain:"COUNT(*) with WHERE clause counts only rows satisfying the condition — students with Marks > 60."
  },
  // Q2 — Theory
  {
    id:2, type:"theory",
    q: "Which of the following is NOT a property of a transaction in DBMS?",
    opts:["Atomicity","Consistency","Isolation","Normalization"],
    ans:3, explain:"ACID stands for Atomicity, Consistency, Isolation, Durability. Normalization is a database design technique, not a transaction property."
  },
  // Q3 — Theory
  {
    id:3, type:"theory",
    q: "A primary key constraint ensures which of the following?",
    opts:["Values can be NULL","Values are unique and NOT NULL","Values can be duplicated","Values are foreign references"],
    ans:1, explain:"Primary key = UNIQUE + NOT NULL. It uniquely identifies each row and cannot contain NULL values."
  },
  // Q4 — SQL Query
  {
    id:4, type:"query",
    q: "What does the following query return?\n\nSELECT DISTINCT Department FROM Employee;",
    opts:["All employees and their departments","Unique department names only","Departments with duplicates removed from Employee table","Count of departments"],
    ans:1, explain:"DISTINCT removes duplicate values. This returns each unique department name exactly once from the Employee table."
  },
  // Q5 — Theory
  {
    id:5, type:"theory",
    q: "Which normal form eliminates partial dependencies?",
    opts:["1NF","2NF","3NF","BCNF"],
    ans:1, explain:"Second Normal Form (2NF) eliminates partial dependencies — where a non-key attribute depends on part of a composite primary key."
  },
  // Q6 — Theory
  {
    id:6, type:"theory",
    q: "In an E-R diagram, a diamond shape represents:",
    opts:["Entity","Attribute","Relationship","Key attribute"],
    ans:2, explain:"In E-R diagrams: Rectangle = Entity, Diamond = Relationship, Ellipse = Attribute, Double ellipse = Multi-valued attribute."
  },
  // Q7 — SQL Query
  {
    id:7, type:"query",
    q: "What is the result of:\n\nSELECT Name FROM Student\nWHERE USN IN (SELECT USN FROM Marks WHERE Score > 75);",
    opts:["Names of students who scored above 75","All student names","Names of students with USN matching marks table","Students with score exactly 75"],
    ans:0, explain:"This correlated subquery uses IN with a subquery. It returns names of students whose USN appears in the Marks table with Score > 75."
  },
  // Q8 — Theory
  {
    id:8, type:"theory",
    q: "Which join returns all rows from the left table and matching rows from the right table?",
    opts:["INNER JOIN","RIGHT JOIN","LEFT JOIN","FULL OUTER JOIN"],
    ans:2, explain:"LEFT JOIN (LEFT OUTER JOIN) returns ALL rows from the left table and matching rows from the right. Non-matching right rows are NULL."
  },
  // Q9 — Theory
  {
    id:9, type:"theory",
    q: "The concept of data independence means:",
    opts:["Data cannot be changed","Applications are unaffected by changes in data structure","Data is stored redundantly","Data is always consistent"],
    ans:1, explain:"Data independence means changes to the database schema (physical or logical) do not require changes to application programs."
  },
  // Q10 — SQL Query
  {
    id:10, type:"query",
    q: "What does this query do?\n\nSELECT Department, AVG(Salary)\nFROM Employee\nGROUP BY Department\nHAVING AVG(Salary) > 50000;",
    opts:["Lists all departments","Shows departments where average salary exceeds 50000","Shows employees earning above 50000","Updates salary in each department"],
    ans:1, explain:"GROUP BY groups rows by department. AVG(Salary) computes average per group. HAVING filters groups — only departments with avg salary > 50000 are shown."
  },
  // Q11 — Theory
  {
    id:11, type:"theory",
    q: "What is a foreign key?",
    opts:["A key that uniquely identifies each record","A key that references the primary key of another table","A key used for indexing","A key with NULL values allowed"],
    ans:1, explain:"A foreign key is an attribute in one table that references the primary key of another table, establishing referential integrity between tables."
  },
  // Q12 — Theory
  {
    id:12, type:"theory",
    q: "Which of the following is a DDL command?",
    opts:["SELECT","INSERT","CREATE","COMMIT"],
    ans:2, explain:"DDL (Data Definition Language) commands define database structure: CREATE, ALTER, DROP, TRUNCATE. SELECT/INSERT are DML. COMMIT is TCL."
  },
  // Q13 — SQL Query
  {
    id:13, type:"query",
    q: "Identify the error in:\n\nSELECT Name, Marks\nFROM Students\nWHERE Marks BETWEEN 40 AND 80\nORDER BY Marks ASC;",
    opts:["BETWEEN is incorrect syntax","ORDER BY cannot be used with WHERE","No error — query is valid","ASC should be DESC"],
    ans:2, explain:"This query is perfectly valid. BETWEEN...AND is inclusive of both endpoints. ORDER BY ASC sorts from lowest to highest marks."
  },
  // Q14 — Theory
  {
    id:14, type:"theory",
    q: "BCNF stands for:",
    opts:["Basic Codd Normal Form","Boyce-Codd Normal Form","Binary Codd Normal Form","Base Canonical Normal Form"],
    ans:1, explain:"BCNF = Boyce-Codd Normal Form, developed by Raymond Boyce and Edgar Codd. It's a stricter version of 3NF."
  },
  // Q15 — Theory
  {
    id:15, type:"theory",
    q: "Which of the following is used to undo a transaction in SQL?",
    opts:["COMMIT","ROLLBACK","SAVEPOINT","REVOKE"],
    ans:1, explain:"ROLLBACK undoes all changes made in the current transaction back to the last COMMIT or SAVEPOINT. It's part of TCL (Transaction Control Language)."
  },
  // Q16 — SQL Query
  {
    id:16, type:"query",
    q: "What does this query return?\n\nSELECT Name FROM Employee\nWHERE Salary = (SELECT MAX(Salary) FROM Employee);",
    opts:["All employees","Employee with minimum salary","Employee with maximum salary","Employees with average salary"],
    ans:2, explain:"The subquery finds MAX(Salary). The outer query returns the name(s) of employees whose salary equals that maximum value."
  },
  // Q17 — Theory
  {
    id:17, type:"theory",
    q: "In relational algebra, which operation selects rows satisfying a condition?",
    opts:["Projection (π)","Selection (σ)","Rename (ρ)","Join (⋈)"],
    ans:1, explain:"Selection (σ) in relational algebra filters rows based on a predicate. Projection (π) selects columns. Example: σ_Marks>60(Student)"
  },
  // Q18 — Theory
  {
    id:18, type:"theory",
    q: "A view in SQL is:",
    opts:["A permanent physical table","A virtual table based on a SELECT query","A stored procedure","An index on a table"],
    ans:1, explain:"A VIEW is a virtual/logical table defined by a stored SELECT query. It doesn't store data itself but shows data from underlying tables."
  },
  // Q19 — SQL Query
  {
    id:19, type:"query",
    q: "What is the output of:\n\nSELECT 'Hello' || ' ' || 'World' AS Greeting;",
    opts:["HelloWorld","Hello World","Error — invalid syntax","NULL"],
    ans:1, explain:"The || operator in SQL (Oracle/PostgreSQL) is the string concatenation operator. 'Hello' || ' ' || 'World' = 'Hello World'."
  },
  // Q20 — Theory
  {
    id:20, type:"theory",
    q: "Which index type is best for columns with low cardinality (few distinct values)?",
    opts:["B-Tree Index","Hash Index","Bitmap Index","Clustered Index"],
    ans:2, explain:"Bitmap indexes are ideal for low-cardinality columns (like gender, branch, status) where few distinct values exist across many rows."
  },
  // Q21 — Theory
  {
    id:21, type:"theory",
    q: "What does 'Durability' in ACID properties ensure?",
    opts:["Transaction completes fully or not at all","Committed transactions survive system failures","Concurrent transactions don't interfere","Database remains consistent after transactions"],
    ans:1, explain:"Durability guarantees that once a transaction is COMMITTED, it persists even if the system crashes. This is achieved through write-ahead logging (WAL)."
  },
  // Q22 — SQL Query
  {
    id:22, type:"query",
    q: "What does the following create?\n\nCREATE INDEX idx_name ON Student(Name);",
    opts:["A new table called idx_name","An index on the Name column of Student table","A constraint on Student","A view of Student"],
    ans:1, explain:"CREATE INDEX creates an index on the specified column(s) to speed up search queries. Here, idx_name is an index on the Name column of the Student table."
  },
  // Q23 — Theory
  {
    id:23, type:"theory",
    q: "The process of decomposing a table to remove redundancy is called:",
    opts:["Denormalization","Normalization","Fragmentation","Partitioning"],
    ans:1, explain:"Normalization is the systematic process of decomposing tables to eliminate data redundancy and insertion/update/deletion anomalies."
  },
  // Q24 — Theory
  {
    id:24, type:"theory",
    q: "Which concurrency problem occurs when a transaction reads a value twice and gets different results?",
    opts:["Dirty Read","Phantom Read","Non-Repeatable Read","Lost Update"],
    ans:2, explain:"Non-Repeatable Read occurs when a transaction reads the same row twice and another transaction modifies/deletes it in between, giving different results."
  },
  // Q25 — SQL Query
  {
    id:25, type:"query",
    q: "What does this query accomplish?\n\nUPDATE Student SET Branch='CSE' WHERE USN='1RJ22CS001';",
    opts:["Deletes the student","Inserts a new student","Updates the Branch for one student","Selects a student"],
    ans:2, explain:"UPDATE...SET changes column values. WHERE restricts it to the student with USN='1RJ22CS001'. Without WHERE, all rows would be updated."
  },
  // Q26 — Theory
  {
    id:26, type:"theory",
    q: "In SQL, the NULL value means:",
    opts:["Zero","Empty string","Unknown or missing value","False"],
    ans:2, explain:"NULL represents an unknown, missing, or inapplicable value. NULL ≠ 0 and NULL ≠ ''. Use IS NULL (not = NULL) to check for it."
  },
  // Q27 — Theory
  {
    id:27, type:"theory",
    q: "What is a trigger in DBMS?",
    opts:["A scheduled backup job","A stored procedure that executes automatically on DML events","An index for fast search","A type of constraint"],
    ans:1, explain:"A trigger is a stored procedure that automatically executes (fires) in response to INSERT, UPDATE, or DELETE events on a table."
  },
  // Q28 — SQL Query
  {
    id:28, type:"query",
    q: "What is the result of:\n\nSELECT Name FROM Student\nWHERE Name LIKE 'A%';",
    opts:["Students whose name contains 'A'","Students whose name starts with 'A'","Students whose name ends with 'A'","Students whose name is exactly 'A'"],
    ans:1, explain:"LIKE 'A%' matches any string starting with 'A'. The % wildcard matches zero or more characters after 'A'."
  },
  // Q29 — Theory
  {
    id:29, type:"theory",
    q: "Which of the following is a DML command?",
    opts:["CREATE","ALTER","DELETE","GRANT"],
    ans:2, explain:"DML (Data Manipulation Language) includes SELECT, INSERT, UPDATE, DELETE. CREATE/ALTER are DDL. GRANT is DCL."
  },
  // Q30 — Theory
  {
    id:30, type:"theory",
    q: "In the relational model, a tuple refers to:",
    opts:["A column in a table","A row in a table","The table name","A constraint"],
    ans:1, explain:"In relational model terminology: Tuple = Row, Attribute = Column, Relation = Table, Domain = Data type."
  },
  // Q31 — SQL Query
  {
    id:31, type:"query",
    q: "What does this query do?\n\nSELECT A.Name, B.Course\nFROM Student A\nINNER JOIN Enrollment B ON A.ID = B.StudentID;",
    opts:["Returns all students even without enrollment","Returns students and their enrolled courses","Returns only enrollment records","Returns only students without courses"],
    ans:1, explain:"INNER JOIN returns only matching rows from both tables — students who have enrollment records. A and B are table aliases."
  },
  // Q32 — Theory
  {
    id:32, type:"theory",
    q: "What is deadlock in DBMS?",
    opts:["When a transaction reads wrong data","When two or more transactions are waiting for each other's locks indefinitely","When a database crashes","When an index becomes corrupted"],
    ans:1, explain:"Deadlock is a situation where two or more transactions are permanently waiting for each other to release locks — a circular wait condition."
  },
  // Q33 — Theory
  {
    id:33, type:"theory",
    q: "Which SQL clause is used to filter groups after GROUP BY?",
    opts:["WHERE","FILTER","HAVING","SELECT"],
    ans:2, explain:"HAVING filters groups after GROUP BY. WHERE filters rows before grouping. You cannot use aggregate functions in WHERE but can in HAVING."
  },
  // Q34 — SQL Query
  {
    id:34, type:"query",
    q: "What is the output?\n\nSELECT UPPER('database') AS Result;",
    opts:["database","DATABASE","Database","Error"],
    ans:1, explain:"UPPER() function converts all characters in a string to uppercase. UPPER('database') = 'DATABASE'."
  },
  // Q35 — Theory
  {
    id:35, type:"theory",
    q: "Which of the following ensures referential integrity?",
    opts:["Primary Key","Check constraint","Foreign Key","Unique constraint"],
    ans:2, explain:"Foreign Key enforces referential integrity by ensuring the referenced value exists in the parent table. Prevents orphan records."
  },
  // Q36 — Theory
  {
    id:36, type:"theory",
    q: "In 3NF, transitive dependency means:",
    opts:["A non-key attribute depends directly on primary key","A non-key attribute depends on another non-key attribute","Two attributes are identical","All attributes are keys"],
    ans:1, explain:"Transitive dependency: A → B → C where A is the key. Here C transitively depends on A through B. 3NF eliminates such dependencies."
  },
  // Q37 — SQL Query
  {
    id:37, type:"query",
    q: "Analyze this query:\n\nSELECT COUNT(DISTINCT Branch) FROM Student;",
    opts:["Counts all students","Counts total rows in Student","Counts number of unique branches","Returns branch names"],
    ans:2, explain:"COUNT(DISTINCT Branch) counts only the unique/distinct values in the Branch column, not total rows."
  },
  // Q38 — Theory
  {
    id:38, type:"theory",
    q: "A candidate key is:",
    opts:["Any column in a table","A minimal superkey that can uniquely identify a tuple","The primary key only","A foreign key reference"],
    ans:1, explain:"A candidate key is a minimal superkey — a set of attributes that uniquely identifies tuples, with no unnecessary attributes. A table can have multiple candidate keys."
  },
  // Q39 — Theory
  {
    id:39, type:"theory",
    q: "What is the purpose of the CHECK constraint?",
    opts:["Ensures column values are unique","Limits the values allowed in a column","Creates a relationship between tables","Prevents NULL values"],
    ans:1, explain:"CHECK constraint restricts column values to satisfy a specified condition. Example: CHECK(Age >= 18) ensures only ages 18+ are inserted."
  },
  // Q40 — SQL Query
  {
    id:40, type:"query",
    q: "What does TRUNCATE TABLE Student do compared to DELETE FROM Student?",
    opts:["Both are identical","TRUNCATE is faster, cannot be rolled back in most DBMS, removes all rows","DELETE is faster than TRUNCATE","TRUNCATE removes only the first row"],
    ans:1, explain:"TRUNCATE removes all rows faster than DELETE (no logging per row), resets identity, and in most DBMS cannot be rolled back. DELETE can be rolled back and supports WHERE."
  },
  // Q41 — Theory
  {
    id:41, type:"theory",
    q: "Which isolation level prevents dirty reads but allows non-repeatable reads?",
    opts:["READ UNCOMMITTED","READ COMMITTED","REPEATABLE READ","SERIALIZABLE"],
    ans:1, explain:"READ COMMITTED prevents dirty reads (reading uncommitted data) but still allows non-repeatable reads. It's the default in many DBMS like PostgreSQL, Oracle."
  },
  // Q42 — Theory
  {
    id:42, type:"theory",
    q: "An attribute that can have more than one value for a single entity is called:",
    opts:["Derived attribute","Composite attribute","Multi-valued attribute","Simple attribute"],
    ans:2, explain:"A multi-valued attribute can hold multiple values for one entity. Example: Phone numbers (a person can have multiple). Shown with double ellipse in E-R diagram."
  },
  // Q43 — SQL Query
  {
    id:43, type:"query",
    q: "What is wrong with this query?\n\nSELECT Name, SUM(Salary)\nFROM Employee;",
    opts:["SUM cannot be used with SELECT","Name must also be in GROUP BY or be aggregated","Employee table doesn't exist","Salary must be an integer"],
    ans:1, explain:"When using aggregate functions, all non-aggregated columns must appear in GROUP BY. Name is not aggregated and not in GROUP BY, causing an error."
  },
  // Q44 — Theory
  {
    id:44, type:"theory",
    q: "Which of these is a characteristic of a relational DBMS?",
    opts:["Data stored as files only","Data organized in tables with rows and columns","Data stored as graphs","Data stored as documents"],
    ans:1, explain:"RDBMS organizes data in tables (relations) consisting of rows (tuples) and columns (attributes), following Codd's relational model."
  },
  // Q45 — Theory
  {
    id:45, type:"theory",
    q: "The operation that combines two relations based on a common attribute is:",
    opts:["Union","Intersection","Natural Join","Cartesian Product"],
    ans:2, explain:"Natural Join combines tables based on common attribute names, eliminating duplicate columns. It's equivalent to equi-join on all common attributes."
  },
  // Q46 — SQL Query
  {
    id:46, type:"query",
    q: "What does this stored procedure skeleton do?\n\nCREATE PROCEDURE GetStudent(IN p_usn VARCHAR(20))\nBEGIN\n  SELECT * FROM Student WHERE USN = p_usn;\nEND;",
    opts:["Creates a trigger","Creates a view","Creates a stored procedure that retrieves student by USN","Deletes a student procedure"],
    ans:2, explain:"This creates a stored procedure named GetStudent with an IN parameter p_usn. When called, it selects all details of the student with that USN."
  },
  // Q47 — Theory
  {
    id:47, type:"theory",
    q: "Which of the following best describes a superkey?",
    opts:["A key that is always a single attribute","A set of attributes that uniquely identifies tuples (may have extra attributes)","A key that references another table","A key with NULL values"],
    ans:1, explain:"A superkey is any set of attributes that uniquely identifies rows. It may contain extra unnecessary attributes. A candidate key is a minimal superkey."
  },
  // Q48 — Theory
  {
    id:48, type:"theory",
    q: "What is database sharding?",
    opts:["Backing up the database","Horizontal partitioning of data across multiple servers","Vertical scaling of a single server","Creating redundant copies of data"],
    ans:1, explain:"Sharding is a horizontal scaling technique that partitions data across multiple database servers (shards), each holding a subset of the total data."
  },
  // Q49 — SQL Query
  {
    id:49, type:"query",
    q: "Analyze the following:\n\nSELECT Name FROM Student\nEXCEPT\nSELECT Name FROM Dropout;",
    opts:["Returns all students and dropouts","Returns names in Student that are NOT in Dropout","Returns names common to both","Returns names only in Dropout"],
    ans:1, explain:"EXCEPT (MINUS in Oracle) returns rows from the first SELECT that are NOT present in the second SELECT. Here: students who have not dropped out."
  },
  // Q50 — Theory
  {
    id:50, type:"theory",
    q: "Which statement about SQL indexes is TRUE?",
    opts:["Indexes always speed up all queries","Indexes slow down SELECT but speed up INSERT","Indexes speed up SELECT/WHERE queries but may slow down INSERT/UPDATE/DELETE","Indexes have no effect on query performance"],
    ans:2, explain:"Indexes speed up read operations (SELECT with WHERE, ORDER BY, JOIN) but add overhead to write operations (INSERT/UPDATE/DELETE) since the index must be maintained."
  }
];

// Verify counts
console.log("Total questions:", DBMS_QUESTIONS.length);
console.log("Query type:", DBMS_QUESTIONS.filter(q=>q.type==='query').length);
console.log("Theory type:", DBMS_QUESTIONS.filter(q=>q.type==='theory').length);
