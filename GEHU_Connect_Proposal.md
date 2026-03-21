# GEHU Connect : Student Portal Redesign

## 1. Project and Team Information

**Team Name:** Avengers

* **Team Lead:** Maitri Goyal (Roll No: 2418628) - maitrigoyal27@gmail.com
* **Team Member 2:** Manisha (Roll No: 2419475) - ku.manisha.bisht@gmail.com
* **Team Member 3:** Mohit Purohit (Roll No: 2419260) - mohit5chandra7purohit7@gmail.com
* **Team Member 4:** Shyamali Bisht (Roll No: 2418996) - bishtshyamali23@gmail.com

## 2. Proposal Description

### Motivation
The UI of our college website is very old. During mass use, for example, during result announcement time, the website takes so much time to load and sometimes it doesn't even work, maybe because the backend logic is not well implemented. Another problem is that a lot of events happen on campus, but the majority of students still don't know what events, workshops, hackathons, etc., are ongoing. In the same way, most of the time the notice for fees submission and other circulars is also missed by students.

In the notice section, it still contains notices from previous years up to 2018, which are of no use. The online method for back paper form submission is very hard; students have to scroll 2 to 3 times from the list of scheduled examinations to find their back paper examination dates. So many clubs exist in the university, yet no one is aware of the actual number, how many clubs there are, the total number of member capacity, the vacancy left, etc. Also, there isn't an alert notice if a student is going low on attendance, how many classes they will need to maintain their attendance, or what was the last topic taught in class.

### State of the Art / Current Solution
Everyone, mainly students, talks about this problem, but no one has done something yet to actually solve it. It's an assumption that currently the respective authorities might be thinking of measures to take and apply to make the website better. And by the time they do it, we will have to use the current college website.

### Project Goals and Milestones

* **Phase 1:** Focus on requirement analysis, system planning, and prototype design. The existing GEHU portal was studied to identify issues such as outdated UI, poor navigation, and lack of predictive features. Based on this analysis, the core modules of the system were defined (Authentication, Dashboard, Attendance, Assignments, Circulars, Profile). The overall system architecture was designed, outlining the interaction between frontend, backend, and database components. Wireframes and high-fidelity UI mockups were created using Figma, and a clickable prototype was developed to demonstrate workflow. Work distribution among team members was also finalized.

* **Phase 2:** Developing the frontend and backend of the system. The frontend was built using React.js to create a responsive and modular UI. Core modules were implemented as functional components. The backend was developed using Node.js and Express.js to create RESTful APIs for handling authentication and data management. JWT-based authentication was implemented. During this phase, dummy data was used to test functionality, and the frontend was successfully integrated with the backend APIs.

* **Phase 3:** The backend was connected to the MongoDB database to store and manage real-time data. Database schemas were designed for users, attendance, assignments, and circulars. CRUD operations were implemented. Predictive features such as attendance warnings and performance analytics were added. Testing and optimization were performed to ensure system reliability.

### Project Approach
1. We plan to complete the project by dividing it into 4 modules. Each module will contain some frontend, backend, and database parts.
2. Then we will create a file system hierarchy. There will be mainly three folders: Frontend, Backend, and Database.
3. We will use the **MERN stack** for development. The frontend will be built using **React.js** for a dynamic user interface. The backend will be developed using **Node.js** and **Express.js** to provide RESTful APIs. To store user data securely and flexibly, we will use **MongoDB**.

### System Architecture (High Level)
```text
/GEHUlite
├── /Frontend (React.js)
│   ├── App.jsx
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Notices.jsx
│   │   ├── ExamsAndResult.jsx
│   │   └── ClubsAndEvents.jsx
│   └── styles/
├── /Backend (Node.js & Express)
│   ├── index.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   └── noticeRoutes.js
│   └── controllers/
└── /Database (MongoDB)
    ├── models/
    │   ├── User.js
    │   ├── Notice.js
    │   └── Event.js
    └── dbConnect.js
```

### Project Outcome / Deliverables
For Phase 1 we will have the login page, which will redirect the student to the student page where all necessary information that they regularly use will be provided. That student section will have sections like Academics, Notices, Fees, Clubs and Events, and Exams. All these sections will have their respective pages for which we will write the backend logic by Phase 2. The student page will be made ready and will contain the most important things like name, student ID, student roll no, current backlogs, current CGPA, and attendance.

### Assumptions
We are assuming that for connecting servers of different cells like the fee cell, exam cell, erp cell, we will just need to add the server URL to the specific part of a function of one of the files in the backend folder.
