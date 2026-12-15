# <ins>RTU Portal Compass: Documentation </ins>
## 1. Project Documentation
### 1.1 Overview
RTU Portal Compass is a student-made guide that helps students find their way around the RTU student portal. The existing portal can be confusing, especially for first-time users and for tasks that span several offices, so Portal Compass breaks those tasks into clear, step-by-step instructions. Its sections cover Accounts Receivable, Enrollment Support, Student Services, and Utilities where each task is a short card that expands into a step, so students can follow along at their own pace. <br>
### 1.2 Objectives
• To simplify the portal experience and turn the portal's complex screens and processes into clear, easy-to-follow steps so students can complete tasks on their own. <br>
• To reduce confusion and repeated inquiries and give students a reliable reference for common concerns such as payments, enrollment, evaluation, and clearance, so they spend less time waiting in lines or asking offices for help. <br>
• To improve access to student services and make essential information available anytime, on any device, so students can handle their requirements accurately and on time. <br>
### 1.3 Scope
• Step-by-step guides for Accounts Receivable, Enrollment Support, Student Services, and Utilities <br>
• A campus map guide for the book purchase process <br>
• Light and dark display modes and a help feature <br>

## 2. System Architecture 
<img width="1106" height="781" alt="image" src="https://github.com/portalv2/RTU-Portal-Compass/blob/5e5055639065889e356b41df32f8dea9fb8b4afe/Document_Image/System%20Architecture.png" /> <br>

**External Services:**
Supabase, esm.sh CDN, and Google Fonts. There are no maps nor payment APIs. 


| Layer | Languages and services | Function |
| :--- | :--------------------: | :--- |
| FRONTEND | HTML, CSS, Javascript |It structures, functions, and designs the page and calling API|
| BACKEND | Supabase Auth and Data API | It retrieves the Authorization and Data requested by the frontend from the database |
| DATABASE | Supabase PostgreSQL | It stores the Account’s data such as profile details and academic details  |
| External Services | Supabase, esm.sh CDN, Google Fonts | Supabase handles the sign in, forgot password and also provides API in order for the website to access the data. esm.sh CDN handles the communication with the JS client with the Supabase and finally Google fonts which used for Material Icons to get the basic and normal icons. |


## 3. Feature Walkthrough
### 3.1 Portal Navigation Guide
To better guide students in navigating the RTU Portal Compass, there is a sidebar on the left side of every page that groups the available guides by the service they belong to. Under Accounts Receivable, students find the Payment Report guide, which explains how to read their history of payments. It also has a seven-step walkthrough on buying books from BAU, shown on a map of the Pasig campus. Under Enrollment Support is the Enrollment/Registration guide, which walks students through enrolling online. It also reminds them to visit the Management Information System Office (MISO) for printing and stamping. Under Student Services, the Individual Evaluation Report guide shows students how to check their grades and courses across all year levels, with a note about a common NSTP bug and a grading system conversion table, while the Online Clearance Request guide explains the seven steps of requesting a clearance and lists the offices to email if the clearance remains uncleared after one week. Each guide uses numbered steps with screenshots, so students can follow along without issue. At the bottom of the sidebar, the Contact Us page gives the group's email address and a link to the official RTU offices' email directory. A Log Out button is also present to give students the option to log out when the RTU Portal Compass is not in use. 
### 3.2 Student Profile DashBoard
The My Profile section gives an overview of the student's information. Below it, two tabs hold the details: Personal Information (full name, student number, date of birth, gender, email address, contact number, home address) and Academic Details (name, student number, campus, college, year level or status, enrolled term, and block or enrollment status). A "Loading your profile..." message appears while data is retrieved, and a notice directs students to the Office of the University Registrar to correct any information.
### 3.3 Theme Mode
Theme Mode is a dark mode toggle in the top bar of every page, next to the help icon. With one click, students can switch between the light and dark appearance of the guide, which reduces eye strain at night or in low light without leaving the page they are reading.
### 3.4  Account Authentication
To keep students' account secure, the RTU Portal Compass also features a Log In page, where students are required to enter their institutional email and password. This page also features a "Forgot Password?" button, so that students can recover their account. Once they're in the Forgot Password section on the login page, they then open the reset link from their inbox, and create a new password before logging in again to confirm it works. Once signed in, students land on the main page of the RTU Portal Compass, where they can see their personal and academic information.

## 4. API and Database Integration
### 4.1 API Integration
The system does not have its own server or API. Instead, the web pages connect directly to Supabase, an online service that manages user accounts and stored data. Users sign in with their email address and password, the profile page checks whether a user is signed in and redirects them to the sign-in page or not. Signing out ends the user’s session.
### 4.2 Database Integration
The profile page reads data from two Supbase tables: profile_details and Academic_Details. Each table is filtered by the signed-in user’s email, which fills the profile and academic sections of the page. The current code only reads data; it does not add, change or delete anything. The connection to Supabase is set up in supabase-client.js, and the data is displayed in My_Profile.html. <br>

<img width="1106" height="781" alt="image" src="https://github.com/portalv2/RTU-Portal-Compass/blob/5e5055639065889e356b41df32f8dea9fb8b4afe/Document_Image/Supabase%20Database.png" />
<div align = "center" > Figure 4.1 Supabase Schema Visualization </div>

## 5. Technical Implementation, Development Workflow, and Deployment
### 5.1 Overview
The student portal can be confusing for new users. This website is a step-by-step instruction that shows student how it use it, the website covers the five tasks:

| Services | What it explains |
|  :---: | :--- |
| 1. Payment Report | How to review and understand your payment reports, plus how to purchase a book on campus. |
| 2. Enrollment/Registration | How to sign up for your block each semester and each year. |
| 3. Individual Evaluation Report | How to see your grades and courses you have finished every year and the ones you will take next, plus a grading system conversion so you know your grade equivalent is. |
| 4. Online Clearance Request | How to request clearance online so that students will have an easy transaction at the offices. |
| 5. Change Own Password | How to change or update your password to access the account, in two methods. |


### 5.2 Technical Implementation
RTU Portal Compass is built in these parts:
• **HTML** pages handle the texts, headings, and images. These cover the main page, the five guide pages and contact page. <br>
• **CSS** controls the colors, fonts, layout, including the light and dark mode of the website. <br>
• **JAVASCIPT** adds the moving parts. It animates the guide steps, opens and closes the menu bar and shows tooltips. It also handles sign-in, profile data, and logout. <br>
• **IMAGES** the screenshot and pictures used in the guides. <br>
• **SUPABASE** handles the email sign-in and forgot password. It also uses an API to access the data in Supabase. Because of it, the guide does not keep the details in its own file. <br>
The project also includes the **RTU Portal flowchart** that maps how the website works. <br>
### 5.3 Deployment Workflow
**Plan**: The team decided to shift from the original plan of redesigning the RTU Portal to creating a website that guides students how to navigate it. <br>
**Gather data**: The team conducted a survey to identify which modules or services RTU students found confusing to operate in RTU Portal. <br> 
**Build**: The developers created HTML for the sign-in page, main page, the five guide pages, and the contact page, a total of 8 pages. Styled the website with CSS, and added JavaScript features for better user experience using VS Code, and integrated Supabase for backend data. <br> 
**Save changes**: Each member used git commit for each change so there is history to go to review if a mistake was made. <br> 
**Share**: Members used git push to upload the changes to GitHub so every team member could work on the same latest version of the website. <br> 
**Test and Improve**: The team tested the site on a laptop using VS Code to verify that it met the expected output, check if any parts needed fixing, added the features that were needed, and ensure the website was easy to navigate.
### 5.4 Deployment
RTU Portal Compass is currently locally supported and not yet accessible online.
## 6. Known Limitations and Proposed Improvements
|KNOWN LIMITATIONS | PROPOSED IMPROVEMENTS |
| :--- | :-- |
| The website relies on screenshots and images to explain portal procedures. | Add more written explanations and interactive demonstrations to make instructions easier to understand. |
| Some text and labels inside instructional screenshots are small and difficult to read. | Use higher-resolution images, zoom functionality, and larger text for better readability. |
| No search bar, so students must open each page and expand each step to find what they need | Add a search feature and frequently asked questions section. |
| Some pages contain long instructions, which may make the website tiring to navigate. | Divide the instructions into smaller sections and use numbered steps, icons, and highlighted reminders. |
| Expandable instruction sections do not clearly show which steps students have already completed. | Add checkboxes or progress indicators to track their progress while following the guide. 
| The campus map only uses pictures and is not interactive. | Add an interactive map showing important campus locations. |
| Some sidebar categories may be confusing for new users.  | Organize the sidebar and use clear labels for each category. 
| Cannot easily tell if the instructions are updated. | Display the date when each guide was last updated. |
| Every step starts closed, so reading takes many clicks. | Add the expand all button. |


## 7. Appendix
### 7.1 Source Code Repository 
**GitHub Repository**:  <br>
https://github.com/portalv2/RTU-Portal-Compass <br> 
• The main repository of RTU Portal Compass. It holds the full source code: the HTML pages, stylesheets, JavaScript modules, images and project files.  <br>

### 7.2 API Documentation
**Supabase Database (Project Endpoint)**:  <br>
https://lvmeffwqhddvgcbrerhi.supabase.co <br>
• The hosted Supabase project that serves as the system’s backend. It provides authentication and the database tables profile_details and Academic_Details.  <br>

**Supabase Client Configuration**:  <br>
https://github.com/portalv2/RTU-Portal-Compass/blob/main/javascript/supabase-client.js <br>
• The code that creates the one shared Supabase client. Every other script imports it to communicate with the backend.  <br>

**Supabase Database (Project Endpoint)**:  <br>
https://lvmeffwqhddvgcbrerhi.supabase.co <br>
• The hosted Supabase project that serves as the system’s backend. It provides authentication and the database tables profile_details and Academic_Details.  <br>

### 7.3 Other supporting system documents
**RTU Student Portal**:  <br>
https://rtu.campus-erp.com/Student/Login.php <br>
• The official RTU student portal that Portal Compass provides guidance for.  <br>

**Official RTU Website (Contact Us)** :  <br>
https://www.rtu.edu.ph/contact-us/ <br>
• The university’s official contact page, referenced in the Contact Us guide for concerns that need university support.  <br>

**System Flowchart**:  <br>
https://github.com/portalv2/RTU-Portal-Compass/blob/main/Flowchart.png <br>
• Diagram of how the system’s pages and scripts connect, from sign-in through the guide pages.  <br>


