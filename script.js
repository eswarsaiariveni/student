// 1. Faculty Data with HOD and Staff
const facultyData = {
    "CSE": [
        { name: "Dr.S.Nagarjuna Reddy",  role: "HOD",                        phone: "+91 95051 86576", img: "CSE-HOD.jpeg" },
        { name: "Dr.M.Srinivasa Rao",    role: "Professor & Dean",           phone: "+91 93900 13245", img: "CSE-1.jpg" },
        { name: "Dr.D.Veeraiah",         role: "Professor",                  phone: "+91 83339 05834", img: "CSE-2.jpeg" },
        { name: "Dr.Ch.Venkata Naraya",  role: "Professor",                  phone: "+91 89856 61847", img: "CSE-3.JPG" },
        { name: "Dr.D.Venkata Subbaiah", role: "Professor",                  phone: "+91 94403 73828", img: "CSE-4.jpg" },
        { name: "Dr.Y.V.Bhasakar Reddy", role: "Professor",                  phone: "+91 98482 49504", img: "CSE-5.jpeg" },
        { name: "Dr.K.Devi Priya",       role: "Professor",                  phone: "+91 77309 73355", img: "CSE-6.jpeg" },
        { name: "Dr.J.N.R",              role: "Professor",                  phone: "+91 98666 40155", img: "CSE-7.jpeg" },
        { name: "Dr.G.Minni",            role: "Professor",                  phone: "+91 98492 4800", img: "CSE-8.jpeg" },
        { name: "Dr.B.S.R.Krishna",      role: "Professor",                  phone: "+91 94908 35580", img: "CSE-9.jpg" },
        { name: "Dr.G.V.Suresh",         role: "Associate Professor",        phone: "9876543216", img: "CSE-10.jpg" },
        { name: "Dr.K.Venkatrao",        role: "Associate Professor",        phone: "+91 96667 08044", img: "CSE-11.jpg" },
        { name: "Dr.S.Govindu",          role: "Associate Professor",        phone: "+91 99484 82327", img: "CSE-12.jpeg" },
        { name: "Dr.K.Sunil Kumar",      role: "Associate Professor",        phone: "+99897 89998", img: "CSE-13.jpeg" },
        { name: "Dr.N.V.Maha Lakshmi",   role: "Associate Professor",        phone: "+94918 93665", img: "CSE-14.jpeg" },
        { name: "Dr.B.Swanth",           role: "Associate Professor",        phone: "+94916 48835", img: "CSE-15.jpg" },
        { name: "Dr.G.Sambi Reddy",      role: "Associate Professor",        phone: "+81848 48567", img: "CSE-16.jpg" },
        { name: "Dr.R.Ashok",            role: "Associate Professor",        phone: "+95735 90067", img: "CSE-17.png" },
        { name: "Mr.A.S.R.C.Murthy",     role: "Sr.Assisatant Professor",    phone: "+91 98854 37665", img: "CSE-18.JPG" },
        { name: "Mr.N.V.Naik ",          role: "Sr.Assisatant Professor",    phone: "+91 78936 44427", img: "CSE-19.JPG" },
        { name: "Mr.N.Srinivasa Rao",    role: "Sr.Assisatant Professor",    phone: "+91601 66361", img: "CSE-20.JPG" },
        { name: "Mr.T.N.V.S.Praveen",    role: "Sr.Assisatant Professor",    phone: "+91 99856 17428", img: "CSE-21.JPG" },
        { name: "Mr.S.Srinivasa Reddy",  role: "Sr.Assisatant Professor",    phone: "+91 70137 01433", img: "CSE-22.jpeg" },
        { name: "Ms.B.Swathi",           role: "Sr.Assisatant Professor",    phone: "+91 81420 06797", img: "CSE-23.JPG" },
        { name: "Ms.P.Sarala",           role: "Sr.Assisatant Professor",    phone: "+91 93930 09616", img: "CSE-24.JPG" },
        { name: "Ms.G.V.Rajya Lakshmi",  role: "Sr.Assisatant Professor",    phone: "+91 94922 70654", img: "CSE-25.JPG" },
        { name: "Mr.B.Usha Rani",        role: "Sr.Assisatant Professor",    phone: "+91 94907 52169", img: "CSE-26.JPG" },
        { name: "Mr.N.Srikanth",         role: "Sr.Assisatant Professor",    phone: "+91 99662 13323", img: "CSE-27.JPG" },
        { name: "Mr.D.Anil Kumar",       role: "Sr.Assisatant Professor",    phone: "+91 79814 61655", img: "CSE-28.JPG" },
        { name: "Mr.Ch.Srinivasa Rao",   role: "Sr.Assisatant Professor",    phone: "+91 98859 90188", img: "CSE-29.JPG" },
        { name: "Mr.Md.Amanatulla",      role: "Sr.Assisatant Professor",    phone: "+91 94938 43237", img: "CSE-30.JPG" },
        { name: "Mr.P.Veera Swamy",      role: "Sr.Assisatant Professor",    phone: "+91 78937 10792", img: "CSE-31.jpeg" },
        { name: "Mr.M.Kiran Kumar",      role: "Sr.Assisatant Professor",    phone: "+91 98855 23003", img: "CSE-32.jpeg" },
       
       
    ],
    "ECE": [
        { name: "Dr.G.Srinivasulu",     role: "HOD",                    phone: "+91-9440831750",  img: "ECE-HOD.JPG" },
        { name: "Dr.E.V.Krishna Rao",   role: "professor",              phone: "+91-9885677608",  img: "1ECE.JPG" },
        { name: "Ms.M.V.L.Bhavani",     role: "Sr.Assistant professor", phone: "+91-8499900955",  img: "2ECE.JPG" },
        { name: "Dr.B.S.Hari Prasad",   role: "Associate Professor",    phone: "+91-9985593978",  img: "3ECE.JPG" },
        { name: "Dr.P.Rakesh Kumar",    role: "Associate Professor",    phone: "+91-9866874710",  img: "4ECE.JPG" },
        { name: "Ms.B.Rajeswari",       role: "Sr.Assistant Professor", phone: "+91-9866885604",  img: "5ECE.JPG" },
        { name: "Dr.A.Narendra Babu",   role: "Professor",              phone: "+91-9160981125",  img: "6ECE.JPG" },
        { name: "Dr.K.Rani Rudrama",    role: "Associate Professor",    phone: "+91-9640213567",  img: "7ECE.JPG" },
        { name: "Dr.Y.Amar Babu",       role: "Professor",              phone: "+91-9440868812",  img: "8ECE.JPG" },
        { name: "Dr.p.Lachi Reddy",     role: "Professor",              phone: "+91-9440349092",  img: "9ECE.JPG" },
        { name: "Ms.K.Pavani",          role: "Sr.Assistant Professor", phone: "+91-9966171239",  img: "10ECE.JPG" },
       

    ],
    "EEE":[
        { name: "Dr.P.Sobha Rani",       role: "HOD",                    phone: "+91-9959108386", img: "EEE-HOD.jpg" },
        { name: "Dr.K.R.L. Prasad",      role: "Professor",              phone: "+91-9010117116", img: "1EEE.JPG" },
        { name: "Dr.J.Siva Vara Prasad", role: "professor",              phone: "+91-8500230515", img: "2EEE.JPG" },
        { name: "Dr.M.Umavani",          role: "Professor",              phone: "+91-9542986377", img: "3EEE.JPG" },
        { name: "Dr.k.Harinadha Reddy",  role: "Professor",              phone: "+91-9542986377", img: "4EEE.JPG" },
        { name: "Dr.M.S.Giridhar",       role: "Professor",              phone: "+91-9492071771", img: "5EEE.JPG" },
        { name: "Dr.B.Pangedaiah",       role: "Associate Professor",    phone: "+91-9490988779", img: "6EEE.JPG" },
        { name: "Mr.P.Deepak Reddy",     role: "Associate Professor",    phone: "+91-9866169303", img: "7EEE.JPG" },
        { name: "Mr.R.Anjaneyulu Naik",  role: "Associate Professor",    phone: "+91-9885082543", img: "8EEE.JPG" },
        { name: "Dr.P.Srihari",          role: "Assistant Professor",    phone: "+91-8008608684", img: "9EEE.JPG" },
        { name: "Mrs. K.S.L. Lavanya",   role: "Sr.Assistant Professor", phone: "+91-9703494046", img: "10EEE.JPG" },
      

    ],
    "MECH":[
       { name: "Dr.M.B.S.Sreekara Reddy",   role: "HOD",                    phone: "+91-7036553399", img: "MECH-HOD.JPG" },
        { name: "Dr.P.Vijaya Kumar",        role: "Professor",              phone: "+91-9490817851", img: "1MECH.JPG" },
        { name: "Dr.P.Ravindra Kumar",      role: "professor",              phone: "+91-9490381201", img: "2MECH.JPG" },
        { name: "Dr.K.Dilip Kumar",         role: "Professor",              phone: "+91-9703169479", img: "3MECH.JPG" },
        { name: "Dr.Murahari Kolli",        role: "Associate Professor",    phone: "+91-8074139826", img: "4MECH.JPG" },
        { name: "Mr.D.Mallikarjuna Rao",    role: "Sr.Assistant Professor", phone: "+91-9700432491", img: "5MECH.JPG" },
        { name: "Mr.S.Srinivasa Reddy",     role: "Associate Professor",    phone: "+91-9848856769", img: "6MECH.JPG" },
        { name: "Dr.B.Sudheer Kumar",       role: "Sr.AssistantProfessor",  phone: "+91-7893924491", img: "7MECH.JPG" },
        { name: "Mr.K.Sai Babu",            role: "Assistant Professor",    phone: "+91-8074473131", img: "8MECH.JPG" },
        { name: "Mr.S.U.Maheswara Reddy",   role: "Assitant Professor",     phone: "+91-9949212979", img: "9MECH.JPG" },
        { name: "Ms.P,Mounika",             role: "Assistant Professor",    phone: "+91-9963656578", img: "10MECH.JPG" },
       
     ]
};
// 2. Course Curriculum Image Mapping
// IMPORTANT: Ensure these filenames match your local files exactly
const courseImages = {
    "CSE": {
        "Sem 1": "CSE-SEM1.png",
        "Sem 2": "CSE-SEM2.png", 
        "Sem 3": "CSE-SEM3.png",
        "Sem 4": "CSE-SEM4.png",
        "Sem 5": "CSE-SEM5.png",
        "Sem 6": "CSE-SEM6.png",
        "Sem 7": "CSE-SEM7.png",
        "Sem 8": "CSE-SEM8.png"
    },
    "ECE": {
        "Sem 1": "ECE-SEM1.png",
        "Sem 2": "ECE-SEM2.png", 
        "Sem 3": "ECE-SEM3.png",
        "Sem 4": "ECE-SEM4.png",
        "Sem 5": "ECE-SEM5.png",
        "Sem 6": "ECE-SEM6.png",
        "Sem 7": "ECE-SEM7.png",
        "Sem 8": "ECE-SEM8.png"
    },
  "EEE": {
        "Sem 1": "EEE-SEM1.png",
        "Sem 2": "EEE-SEM2.png", 
        "Sem 3": "EEE-SEM3.png",
        "Sem 4": "EEE-SEM4.png",
        "Sem 5": "EEE-SEM5.png",
        "Sem 6": "EEE-SEM6.png",
        "Sem 7": "EEE-SEM7.png",
        "Sem 8": "EEE-SEM8.png"
    },
  "MECH": {
        "Sem 1": "MECH-SEM1.png",
        "Sem 2": "MECH-SEM2.png", 
        "Sem 3": "MECH-SEM3.png",
        "Sem 4": "MECH-SEM4.png",
        "Sem 5": "MECH-SEM5.png",
        "Sem 6": "MECH-SEM6.png",
        "Sem 7": "MECH-SEM7.png",
        "Sem 8": "MECH-SEM8.png"
    }
};

// 3. Login Logic
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get values from the form
    const name = document.getElementById('username').value;
    const branch = document.getElementById('branch').value;
    const sem = document.getElementById('semester').value;

    // Set the Welcome Name in the Navbar
    document.getElementById('welcome-name').innerText = name;

    // Switch from Login Page to Main Portal
    document.getElementById('login-page').style.display = 'none';
    document.getElementById('main-website').style.display = 'block';

    // Load initial data based on selection
    renderFaculty(branch);
    loadCourse(branch, sem);
});

// 4. Render Faculty (HOD on Top, 3-Column Grid below)
function renderFaculty(branch) {
    const container = document.getElementById('faculty-container');
    const data = facultyData[branch] || [];
    container.innerHTML = ""; 

    if (data.length > 0) {
        // Separate HOD from others
        const hod = data.find(f => f.role === "HOD" || f.role === "vice - principal" || f.role === "principal" ||f.role === "vice - principal & professor");
        const others = data.filter(f => f.role !== "HOD" && f.role !== "vice - principal" && f.role !== "principal" && f.role !== "vice - principal & professor");

        let html = "";

        // Top Centered HOD Card
        if (hod) {
            html += `
                <div class="top-card-wrapper">
                    <div class="faculty-card">
                        <img src="${hod.img}" class="faculty-img" alt="${hod.name}">
                        <h3>${hod.name}</h3>
                        <p>${hod.role}</p>
                        <p class="faculty-phone">📞 ${hod.phone}</p>
                    </div>
                </div>
            `;
        }

        // 3-Column Grid for Staff
        html += `<div class="faculty-grid-layout">`;
        others.forEach(f => {
            html += `
                <div class="faculty-card">
                    <img src="${f.img}" class="faculty-img" alt="${f.name}">
                    <h3>${f.name}</h3>
                    <p>${f.role}</p>
                    <p class="faculty-phone">📞 ${f.phone}</p>
                </div>
            `;
        });
        html += `</div>`;

        container.innerHTML = html;
    } else {
        container.innerHTML = `<p>No faculty data available for ${branch}.</p>`;
    }
}

// 5. Load Course Curriculum Image
function loadCourse(branch, sem) {
    const container = document.getElementById('course-image-container');
    
    // Safety check: ensure the container exists in HTML
    if (!container) return;

    const branchData = courseImages[branch];
    const imgSrc = branchData ? branchData[sem] : null;

    if (imgSrc) {
        container.innerHTML = `
            <div class="syllabus-frame">
                <img src="${imgSrc}" class="course-img-fluid" alt="${branch} ${sem} Curriculum">
            </div>
        `;
    } else {
        container.innerHTML = `
            <p style="padding:20px; font-weight:bold; color: #002147;">
                Syllabus for ${branch} ${sem} not yet available.
            </p>
        `;
    }
}

// 6. Navigation Functions
function toggleView(view) {
    document.getElementById('home-view').style.display = "none";
    
    // Toggle between Faculty and Course views
    document.getElementById('faculty-view').style.display = (view === 'faculty') ? "block" : "none";
    document.getElementById('course-view').style.display = (view === 'course') ? "block" : "none";
}

function showHome() {
    // Return to the main choices (Faculty / Course)
    document.getElementById('home-view').style.display = "flex";
    document.getElementById('faculty-view').style.display = "none";
    document.getElementById('course-view').style.display = "none";
}

// 7. Logout
function logout() {
    // Simple refresh to reset the portal state
    location.reload();
}