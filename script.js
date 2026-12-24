
 // ============================================
 // MV ADMISSIONS & CAREERS HUB
 // COMPLETE JAVASCRIPT
 // ============================================

 // WHATSAPP NUMBER
 const whatsappNumber = "919392953223";

 // ============================================
 // COLLEGE DIRECTORY DATA
 // NAAC grade is shown only where verified.
 // ============================================

 const colleges = [

   // ANDHRA PRADESH

   {
     name: "KL University (Koneru Lakshmaiah Education Foundation)",
     region: "Andhra Pradesh",
     city: "Vaddeswaram, Guntur",
     courses: "B.Tech: CSE and specialisations, ECE, EEE, Mechanical, Civil, Biotechnology and other technology programmes.",
     grade: "A++"
   },
   {
     name: "Vignan's Foundation for Science, Technology and Research (VFSTR)",
     region: "Andhra Pradesh",
     city: "Vadlamudi, Guntur",
     courses: "B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, Biotechnology, Agricultural Engineering and other programmes.",
     grade: "A+"
   },
   {
     name: "GITAM Deemed University – Visakhapatnam Campus",
     region: "Andhra Pradesh",
     city: "Rushikonda, Visakhapatnam",
     courses: "B.Tech: CSE, AI/ML, Data Science, ECE, EEE, Mechanical, Civil and other engineering programmes.",
     grade: "A++"
   },
   {
     name: "Velagapudi Ramakrishna Siddhartha Engineering College",
     region: "Andhra Pradesh",
     city: "Kanuru, Vijayawada",
     courses: "B.Tech and postgraduate engineering programmes including CSE, ECE, EEE, Mechanical and Civil.",
     grade: "Not verified"
   },
   {
     name: "GMR Institute of Technology",
     region: "Andhra Pradesh",
     city: "Rajam, Srikakulam",
     courses: "B.Tech: CSE, ECE, EEE, Mechanical, Civil, Chemical and other approved engineering branches.",
     grade: "Not verified"
   },
   {
     name: "Aditya University / Aditya Engineering Institutions",
     region: "Andhra Pradesh",
     city: "Surampalem, Kakinada",
     courses: "Engineering programmes including CSE, IT, ECE, EEE, Mechanical, Civil and other technology branches.",
     grade: "Not verified"
   },
   {
     name: "Aditya Institute of Technology and Management (AITAM)",
     region: "Andhra Pradesh",
     city: "Tekkali, Srikakulam",
     courses: "B.Tech: CSE, CSE specialisations, ECE, EEE, Mechanical, Civil and other approved branches.",
     grade: "Not verified"
   },
   {
     name: "Godavari Institute of Engineering and Technology / Godavari Global University",
     region: "Andhra Pradesh",
     city: "Rajamahendravaram",
     courses: "B.Tech programmes across CSE, ECE, EEE, Mechanical, Civil and allied technology areas.",
     grade: "Not verified"
   },
   {
     name: "Madanapalle Institute of Technology and Science (MITS)",
     region: "Andhra Pradesh",
     city: "Madanapalle",
     courses: "B.Tech: CSE and specialisations, IT, ECE, EEE, Mechanical, Civil and other approved branches.",
     grade: "Not verified"
   },
   {
     name: "Prasad V. Potluri Siddhartha Institute of Technology (PVPSIT)",
     region: "Andhra Pradesh",
     city: "Kanuru, Vijayawada",
     courses: "B.Tech: CSE, AI/ML, Data Science, ECE, EEE, Mechanical, Civil and other approved branches.",
     grade: "Not verified"
   },
   {
     name: "Vignan's Institute of Information Technology (VIIT)",
     region: "Andhra Pradesh",
     city: "Duvvada, Visakhapatnam",
     courses: "B.Tech: CSE, AI/ML, AI & Data Science, Cyber Security, IT, ECE, EEE, Mechanical and Civil.",
     grade: "A+"
   },
   {
     name: "Rajeev Gandhi Memorial College of Engineering and Technology (RGM)",
     region: "Andhra Pradesh",
     city: "Nandyal",
     courses: "B.Tech and postgraduate engineering programmes across computing, electronics, electrical, mechanical and civil fields.",
     grade: "Not verified"
   },
   {
     name: "Sree Vidyanikethan Engineering College",
     region: "Andhra Pradesh",
     city: "Tirupati",
     courses: "B.Tech programmes in engineering and technology disciplines.",
     grade: "Not verified"
   },
   {
     name: "G Pulla Reddy Engineering College",
     region: "Andhra Pradesh",
     city: "Kurnool",
     courses: "B.Tech: CSE, ECE, EEE, Mechanical, Civil and other engineering branches.",
     grade: "Not verified"
   },
   {
     name: "SVCET – Sri Venkateswara College of Engineering and Technology",
     region: "Andhra Pradesh",
     city: "Chittoor",
     courses: "B.Tech programmes in CSE, ECE, EEE, Mechanical, Civil and related branches.",
     grade: "Not verified"
   },
   {
     name: "Andhra Loyola Institute of Engineering and Technology",
     region: "Andhra Pradesh",
     city: "Vijayawada",
     courses: "B.Tech programmes in CSE, ECE, EEE, Mechanical, Civil and other engineering branches.",
     grade: "Not verified"
   },
   {
     name: "QIS College of Engineering and Technology",
     region: "Andhra Pradesh",
     city: "Ongole",
     courses: "B.Tech programmes in engineering and technology disciplines.",
     grade: "Not verified"
   },
   {
     name: "RISE Krishna Sai Prakasam Group of Institutions",
     region: "Andhra Pradesh",
     city: "Ongole",
     courses: "Engineering and technology undergraduate programmes.",
     grade: "Not verified"
   },
   {
     name: "PACE Institute of Technology and Sciences",
     region: "Andhra Pradesh",
     city: "Ongole",
     courses: "B.Tech programmes in engineering and technology disciplines.",
     grade: "Not verified"
   },

   // TELANGANA

   {
     name: "Malla Reddy Deemed to be University",
     region: "Telangana",
     city: "Hyderabad",
     courses: "B.Tech programmes, BBA, BCA, science, allied health and other undergraduate and postgraduate programmes.",
     grade: "A++"
   },

   // KARNATAKA

   {
     name: "GITAM Deemed University – Bengaluru Campus",
     region: "Karnataka",
     city: "Bengaluru",
     courses: "B.Tech and other university programmes. Course availability varies by campus and academic year.",
     grade: "A++"
   },

   // TAMIL NADU — CHENNAI REGION

   {
     name: "SRM Institute of Science and Technology (SRMIST)",
     region: "Tamil Nadu",
     city: "Kattankulathur, Chennai Region",
     courses: "B.Tech: CSE and specialisations, AI/ML, Data Science, Cyber Security, ECE, EEE, Mechanical, Civil, Biotechnology and other streams.",
     grade: "A++"
   },
   {
     name: "Saveetha Institute of Medical and Technical Sciences (SIMATS)",
     region: "Tamil Nadu",
     city: "Thandalam, Chennai Region",
     courses: "B.E./B.Tech: CSE, IT, AI & Data Science, ECE, EEE, Mechanical, Civil, Biomedical, Biotechnology and related programmes.",
     grade: "Not verified"
   },
   {
     name: "Sathyabama Institute of Science and Technology",
     region: "Tamil Nadu",
     city: "Semmenchery, Chennai",
     courses: "B.E./B.Tech: CSE, IT, AI & Data Science, ECE, EEE, Mechanical, Civil, Chemical, Biomedical and other specialisations.",
     grade: "A++"
   },
   {
     name: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute",
     region: "Tamil Nadu",
     city: "Avadi, Chennai",
     courses: "B.Tech: CSE, AI & ML, IT, ECE, EEE, Mechanical, Civil, Aeronautical and other technology programmes.",
     grade: "A++"
   },
   {
     name: "Hindustan Institute of Technology and Science (HITS)",
     region: "Tamil Nadu",
     city: "Padur, Kelambakkam",
     courses: "B.Tech: Aerospace, Aeronautical, Automobile, CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science and other branches.",
     grade: "Not verified"
   },
   {
     name: "Rajalakshmi Engineering College",
     region: "Tamil Nadu",
     city: "Thandalam, Chennai Region",
     courses: "B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science, AI & ML, Biotechnology, Chemical and Food Technology.",
     grade: "Not verified"
   },
   {
     name: "Chennai Institute of Technology (CIT)",
     region: "Tamil Nadu",
     city: "Kundrathur, Chennai",
     courses: "B.E./B.Tech: CSE, computing specialisations, IT, ECE, EEE, Mechanical, Civil, Mechatronics and AI & Data Science.",
     grade: "Not verified"
   },
   {
     name: "B.S. Abdur Rahman Crescent Institute of Science and Technology",
     region: "Tamil Nadu",
     city: "Vandalur, Chennai",
     courses: "B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, Chemical, Biotechnology, AI & Data Science and other programmes.",
     grade: "Not verified"
   },
   {
     name: "Vels Institute of Science, Technology and Advanced Studies (VISTAS)",
     region: "Tamil Nadu",
     city: "Pallavaram, Chennai",
     courses: "B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, Biomedical, Biotechnology and other technology programmes.",
     grade: "Not verified"
   },
   {
     name: "Sri Sairam Engineering College",
     region: "Tamil Nadu",
     city: "West Tambaram, Chennai",
     courses: "B.E./B.Tech: CSE, IT, AI & Data Science, ECE, EEE, EIE, Mechanical, Mechatronics, Civil and related programmes.",
     grade: "Not verified"
   },
   {
     name: "St. Joseph's College of Engineering",
     region: "Tamil Nadu",
     city: "Semmencherry, Chennai",
     courses: "B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science and other programmes.",
     grade: "Not verified"
   },
   {
     name: "Panimalar Engineering College",
     region: "Tamil Nadu",
     city: "Poonamallee, Chennai",
     courses: "B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science and related specialisations.",
     grade: "Not verified"
   },
   {
     name: "SRM Easwari Engineering College",
     region: "Tamil Nadu",
     city: "Ramapuram, Chennai",
     courses: "B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil and selected emerging specialisations.",
     grade: "Not verified"
   },
   {
     name: "KCG College of Technology",
     region: "Tamil Nadu",
     city: "Karapakkam, Chennai",
     courses: "B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Aeronautical, Automobile, Civil and other branches.",
     grade: "Not verified"
   },
   {
     name: "Aarupadai Veedu Institute of Technology (AVIT)",
     region: "Tamil Nadu",
     city: "Paiyanoor, Chennai Region",
     courses: "B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, Biomedical and related programmes.",
     grade: "Not verified"
   },
   {
     name: "Loyola-ICAM College of Engineering and Technology (LICET)",
     region: "Tamil Nadu",
     city: "Nungambakkam, Chennai",
     courses: "B.E.: CSE, ECE, EEE, Mechanical. B.Tech: Information Technology and other approved programmes.",
     grade: "Not verified"
   },
   {
     name: "S.A. Engineering College",
     region: "Tamil Nadu",
     city: "Thiruverkadu, Chennai",
     courses: "B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science and related branches.",
     grade: "Not verified"
   },
   {
     name: "Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College",
     region: "Tamil Nadu",
     city: "Avadi, Chennai",
     courses: "B.E./B.Tech: CSE, CSE AI & ML, ECE, EEE, Mechanical, Civil, IT, Biotechnology and Chemical Engineering.",
     grade: "Not verified"
   },
   {
     name: "St. Joseph's Institute of Technology",
     region: "Tamil Nadu",
     city: "Semmencherry, Chennai",
     courses: "B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science and related branches.",
     grade: "Not verified"
   },
   {
     name: "Rajalakshmi Institute of Technology (RIT)",
     region: "Tamil Nadu",
     city: "Kuthambakkam, Chennai",
     courses: "B.E./B.Tech: CSE, AI & ML, IT, ECE, EEE and other approved engineering specialisations.",
     grade: "Not verified"
   },

   // TAMIL NADU — SALEM REGION

   {
     name: "Vinayaka Missions Health City / VMRF (DU), Salem Campus",
     region: "Tamil Nadu",
     city: "Ariyanoor, Salem",
     courses: "Medicine, engineering, science, arts and constituent institution programmes.",
     grade: "Not verified"
   },
   {
     name: "Mahendra Engineering College",
     region: "Tamil Nadu",
     city: "Mahendhirapuri, Namakkal",
     courses: "B.E.: Aeronautical, Agricultural, Civil, CSE, Cyber Security, EEE, ECE, Mechanical, Mechatronics. B.Tech: AI & Data Science, IT. PG: M.E., M.Tech Data Science, MBA, MCA.",
     grade: "Not verified"
   },
   {
     name: "Sona College of Technology",
     region: "Tamil Nadu",
     city: "Suramangalam, Salem",
     courses: "B.E./B.Tech: AI & Data Science, Biomedical, Civil, CSE, EEE, ECE, Fashion Technology, IT, Mechanical and Mechatronics. PG: M.E./M.Tech.",
     grade: "A"
   },
   {
     name: "Sri Shanmugha College of Engineering and Technology",
     region: "Tamil Nadu",
     city: "Sankari, Salem District",
     courses: "Engineering and Technology programmes; Pharmacy, Nursing, Medical Science and Allied Health Sciences divisions.",
     grade: "Not verified"
   },
   {
     name: "Annapoorana Engineering College",
     region: "Tamil Nadu",
     city: "Periyaseeragapadi, Salem",
     courses: "B.E.: Automobile, Civil, CSE, ECE, EEE, Mechanical, IT, AI & Data Science and Biomedical. PG: CSE, Power Electronics, Structural Engineering, Industrial & Safety Engineering, Communication Systems.",
     grade: "A"
   },
   {
     name: "Annapoorana Medical College & Hospitals",
     region: "Tamil Nadu",
     city: "Veerapandi, Salem",
     courses: "Medical education and Allied Health Sciences including Critical Care, Radiography, Operation Theatre Technology, Medical Laboratory Technology and other programmes.",
     grade: "Not verified"
   },
   {
     name: "Vinayaka Mission's Kirupananda Variyar Medical College",
     region: "Tamil Nadu",
     city: "Salem",
     courses: "Medical undergraduate and postgraduate programmes, subject to current approvals.",
     grade: "Not verified"
   },
   {
     name: "Vinayaka Mission's Sankarachariyar Dental College",
     region: "Tamil Nadu",
     city: "Salem",
     courses: "Dental undergraduate and postgraduate programmes, subject to current approvals.",
     grade: "Not verified"
   },
   {
     name: "Vinayaka Mission's College of Physiotherapy",
     region: "Tamil Nadu",
     city: "Salem",
     courses: "Physiotherapy undergraduate and postgraduate programmes, subject to current approvals.",
     grade: "Not verified"
   },
   {
     name: "Vinayaka Missions Aviation Academy",
     region: "Tamil Nadu",
     city: "Salem",
     courses: "Aviation-related academic and training programmes. Confirm current programme availability.",
     grade: "Not verified"
   }

 ];

 // ============================================
 // DIRECTORY EXPAND / COLLAPSE
 // ============================================

 const directoryToggle = document.getElementById("directoryToggle");
 const directoryPanel = document.getElementById("directoryPanel");
 const toggleIcon = document.getElementById("toggleIcon");

 if (directoryToggle && directoryPanel && toggleIcon) {
   directoryToggle.addEventListener("click", function () {
     const isCurrentlyOpen =
       directoryToggle.getAttribute("aria-expanded") === "true";

     if (isCurrentlyOpen) {
       directoryPanel.hidden = true;
       directoryToggle.setAttribute("aria-expanded", "false");
       toggleIcon.textContent = "+";
     } else {
       directoryPanel.hidden = false;
       directoryToggle.setAttribute("aria-expanded", "true");
       toggleIcon.textContent = "−";

       displayColleges();

       directoryPanel.scrollIntoView({
         behavior: "smooth",
         block: "start"
       });
     }
   });
 }

 // ============================================
 // SEARCH AND FILTER
 // ============================================

 const collegeSearch = document.getElementById("collegeSearch");
 const stateFilter = document.getElementById("stateFilter");
 const collegeList = document.getElementById("collegeList");
 const directoryCount = document.getElementById("directoryCount");

 function displayColleges() {
   if (!collegeSearch || !stateFilter || !collegeList || !directoryCount) {
     return;
   }

   const searchTerm = collegeSearch.value.toLowerCase().trim();
   const selectedRegion = stateFilter.value;

   const filteredColleges = colleges.filter(college => {
     const matchesRegion =
       selectedRegion === "all" || college.region === selectedRegion;

     const searchableText =
       `${college.name} ${college.city} ${college.region} ${college.courses}`
         .toLowerCase();

     const matchesSearch = searchableText.includes(searchTerm);

     return matchesRegion && matchesSearch;
   });

   directoryCount.textContent =
     `${filteredColleges.length} college(s) found`;

   collegeList.innerHTML = "";

   if (filteredColleges.length === 0) {
     collegeList.innerHTML = `
       <div class="no-results">
         No colleges found. Try another search.
       </div>
     `;
     return;
   }

   const regions = [
     "Andhra Pradesh",
     "Telangana",
     "Karnataka",
     "Tamil Nadu"
   ];

   regions.forEach(region => {
     const regionColleges = filteredColleges.filter(
       college => college.region === region
     );

     if (regionColleges.length === 0) return;

     const regionSection = document.createElement("section");

     const regionTitle = document.createElement("h3");
     regionTitle.className = "region-heading";
     regionTitle.textContent = region;

     const collegeGrid = document.createElement("div");
     collegeGrid.className = "college-grid";

     regionColleges.forEach(college => {
       const card = document.createElement("article");
       card.className = "college-card";

       card.innerHTML = `
         <h3>${escapeHTML(college.name)}</h3>

         <p class="college-location">
           ${escapeHTML(college.city)}, ${escapeHTML(college.region)}
         </p>

         <div class="college-label">Courses Available</div>
         <p class="college-courses">
           ${escapeHTML(college.courses)}
         </p>

         <div class="college-label">NAAC Grade</div>
         <span class="college-grade">
           ${escapeHTML(college.grade)}
         </span>
       `;

       collegeGrid.appendChild(card);
     });

     regionSection.appendChild(regionTitle);
     regionSection.appendChild(collegeGrid);
     collegeList.appendChild(regionSection);
   });
 }

 // ============================================
 // HTML ESCAPING
 // ============================================

 function escapeHTML(value) {
   return String(value)
     .replaceAll("&", "&amp;")
     .replaceAll("<", "&lt;")
     .replaceAll(">", "&gt;")
     .replaceAll('"', "&quot;")
     .replaceAll("'", "&#039;");
 }

 // Attach search and filter events safely
 if (collegeSearch) {
   collegeSearch.addEventListener("input", displayColleges);
 }

 if (stateFilter) {
   stateFilter.addEventListener("change", displayColleges);
 }

 // Initial display
 displayColleges();

 // ============================================
 // WHATSAPP ENQUIRY FORM
 // ============================================

 const enquiryForm = document.getElementById("enquiryForm");

 if (enquiryForm) {
   enquiryForm.addEventListener("submit", function (event) {
     event.preventDefault();

     const name = document.getElementById("studentName")?.value.trim() || "";
     const phone = document.getElementById("studentPhone")?.value.trim() || "";
     const course = document.getElementById("studentCourse")?.value || "";
     const state = document.getElementById("studentState")?.value || "";
     const message = document.getElementById("studentMessage")?.value.trim() || "";

     const whatsappMessage =
       `Hello MV Admissions & Careers Hub,

 I would like to enquire about admissions.

 Student Name: ${name}
 Phone Number: ${phone}
 Interested Course: ${course}
 Preferred State: ${state}

 Message: ${message}

 Please provide admission guidance.`;

     const encodedMessage = encodeURIComponent(whatsappMessage);

     const whatsappURL =
       `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

     window.open(whatsappURL, "_blank", "noopener,noreferrer");
   });
 }
