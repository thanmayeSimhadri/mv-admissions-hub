// MV ADMISSIONS & CAREERS HUB
const whatsappNumber = "919392953223";

// COLLEGE DIRECTORY DATA
// Each row: [name, city, courses]
const collegeData = {
"Andhra Pradesh": [
["KL University (Koneru Lakshmaiah Education Foundation)","Vaddeswaram, Guntur","B.Tech: CSE and specialisations, ECE, EEE, Mechanical, Civil, Biotechnology and other technology programmes."],
["Vignan's Foundation for Science, Technology and Research (VFSTR)","Vadlamudi, Guntur","B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, Biotechnology, Agricultural Engineering and other programmes."],
["GITAM Deemed University – Visakhapatnam Campus","Rushikonda, Visakhapatnam","B.Tech: CSE, AI/ML, Data Science, ECE, EEE, Mechanical, Civil and other engineering programmes."],
["Velagapudi Ramakrishna Siddhartha Engineering College","Kanuru, Vijayawada","B.Tech and postgraduate engineering programmes including CSE, ECE, EEE, Mechanical and Civil."],
["GMR Institute of Technology","Rajam, Srikakulam","B.Tech: CSE, ECE, EEE, Mechanical, Civil, Chemical and other approved engineering branches."],
["Aditya University / Aditya Engineering Institutions","Surampalem, Kakinada","Engineering programmes including CSE, IT, ECE, EEE, Mechanical, Civil and other technology branches."],
["Aditya Institute of Technology and Management (AITAM)","Tekkali, Srikakulam","B.Tech: CSE, CSE specialisations, ECE, EEE, Mechanical, Civil and other approved branches."],
["Godavari Institute of Engineering and Technology / Godavari Global University","Rajamahendravaram","B.Tech programmes across CSE, ECE, EEE, Mechanical, Civil and allied technology areas."],
["Madanapalle Institute of Technology and Science (MITS)","Madanapalle","B.Tech: CSE and specialisations, IT, ECE, EEE, Mechanical, Civil and other approved branches."],
["Prasad V. Potluri Siddhartha Institute of Technology (PVPSIT)","Kanuru, Vijayawada","B.Tech: CSE, AI/ML, Data Science, ECE, EEE, Mechanical, Civil and other approved branches."],
["Vignan's Institute of Information Technology (VIIT)","Duvvada, Visakhapatnam","B.Tech: CSE, AI/ML, AI & Data Science, Cyber Security, IT, ECE, EEE, Mechanical and Civil."],
["Rajeev Gandhi Memorial College of Engineering and Technology (RGM)","Nandyal","B.Tech and postgraduate engineering programmes across computing, electronics, electrical, mechanical and civil fields."],
["Sree Vidyanikethan Engineering College","Tirupati","B.Tech programmes in engineering and technology disciplines."],
["G Pulla Reddy Engineering College","Kurnool","B.Tech: CSE, ECE, EEE, Mechanical, Civil and other engineering branches."],
["SVCET – Sri Venkateswara College of Engineering and Technology","Chittoor","B.Tech programmes in CSE, ECE, EEE, Mechanical, Civil and related branches."],
["Andhra Loyola Institute of Engineering and Technology","Vijayawada","B.Tech programmes in CSE, ECE, EEE, Mechanical, Civil and other engineering branches."],
["QIS College of Engineering and Technology","Ongole","B.Tech programmes in engineering and technology disciplines."],
["RISE Krishna Sai Prakasam Group of Institutions","Ongole","Engineering and technology undergraduate programmes."],
["PACE Institute of Technology and Sciences","Ongole","B.Tech programmes in engineering and technology disciplines."]
],
"Telangana": [
["Malla Reddy Deemed to be University","Hyderabad","B.Tech programmes, BBA, BCA, science, allied health and other undergraduate and postgraduate programmes."]
],
"Karnataka": [
["GITAM Deemed University – Bengaluru Campus","Bengaluru","B.Tech and other university programmes. Course availability varies by campus and academic year."]
],
"Tamil Nadu": [
["SRM Institute of Science and Technology (SRMIST)","Kattankulathur, Chennai Region","B.Tech: CSE and specialisations, AI/ML, Data Science, Cyber Security, ECE, EEE, Mechanical, Civil, Biotechnology and other streams."],
["Saveetha Institute of Medical and Technical Sciences (SIMATS)","Thandalam, Chennai Region","B.E./B.Tech: CSE, IT, AI & Data Science, ECE, EEE, Mechanical, Civil, Biomedical, Biotechnology and related programmes."],
["Sathyabama Institute of Science and Technology","Semmenchery, Chennai","B.E./B.Tech: CSE, IT, AI & Data Science, ECE, EEE, Mechanical, Civil, Chemical, Biomedical and other specialisations."],
["Vel Tech Rangarajan Dr. Sagunthala R&D Institute","Avadi, Chennai","B.Tech: CSE, AI & ML, IT, ECE, EEE, Mechanical, Civil, Aeronautical and other technology programmes."],
["Hindustan Institute of Technology and Science (HITS)","Padur, Kelambakkam","B.Tech: Aerospace, Aeronautical, Automobile, CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science and other branches."],
["Rajalakshmi Engineering College","Thandalam, Chennai Region","B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science, AI & ML, Biotechnology, Chemical and Food Technology."],
["Chennai Institute of Technology (CIT)","Kundrathur, Chennai","B.E./B.Tech: CSE, computing specialisations, IT, ECE, EEE, Mechanical, Civil, Mechatronics and AI & Data Science."],
["B.S. Abdur Rahman Crescent Institute of Science and Technology","Vandalur, Chennai","B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, Chemical, Biotechnology, AI & Data Science and other programmes."],
["Vels Institute of Science, Technology and Advanced Studies (VISTAS)","Pallavaram, Chennai","B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, Biomedical, Biotechnology and other technology programmes."],
["Sri Sairam Engineering College","West Tambaram, Chennai","B.E./B.Tech: CSE, IT, AI & Data Science, ECE, EEE, EIE, Mechanical, Mechatronics, Civil and related programmes."],
["St. Joseph's College of Engineering","Semmencherry, Chennai","B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science and other programmes."],
["Panimalar Engineering College","Poonamallee, Chennai","B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science and related specialisations."],
["SRM Easwari Engineering College","Ramapuram, Chennai","B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil and selected emerging specialisations."],
["KCG College of Technology","Karapakkam, Chennai","B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Aeronautical, Automobile, Civil and other branches."],
["Aarupadai Veedu Institute of Technology (AVIT)","Paiyanoor, Chennai Region","B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, Biomedical and related programmes."],
["Loyola-ICAM College of Engineering and Technology (LICET)","Nungambakkam, Chennai","B.E.: CSE, ECE, EEE, Mechanical. B.Tech: Information Technology and other approved programmes."],
["S.A. Engineering College","Thiruverkadu, Chennai","B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science and related branches."],
["Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College","Avadi, Chennai","B.E./B.Tech: CSE, CSE AI & ML, ECE, EEE, Mechanical, Civil, IT, Biotechnology and Chemical Engineering."],
["St. Joseph's Institute of Technology","Semmencherry, Chennai","B.E./B.Tech: CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science and related branches."],
["Rajalakshmi Institute of Technology (RIT)","Kuthambakkam, Chennai","B.E./B.Tech: CSE, AI & ML, IT, ECE, EEE and other approved engineering specialisations."],
["Vinayaka Missions Health City / VMRF (DU), Salem Campus","Ariyanoor, Salem","Medicine, engineering, science, arts and constituent institution programmes."],
["Mahendra Engineering College","Mahendhirapuri, Namakkal","B.E.: Aeronautical, Agricultural, Civil, CSE, Cyber Security, EEE, ECE, Mechanical, Mechatronics. B.Tech: AI & Data Science, IT. PG: M.E., M.Tech Data Science, MBA, MCA."],
["Sona College of Technology","Suramangalam, Salem","B.E./B.Tech: AI & Data Science, Biomedical, Civil, CSE, EEE, ECE, Fashion Technology, IT, Mechanical and Mechatronics. PG: M.E./M.Tech."],
["Sri Shanmugha College of Engineering and Technology","Sankari, Salem District","Engineering and Technology programmes; Pharmacy, Nursing, Medical Science and Allied Health Sciences divisions."],
["Annapoorana Engineering College","Periyaseeragapadi, Salem","B.E.: Automobile, Civil, CSE, ECE, EEE, Mechanical, IT, AI & Data Science and Biomedical. PG: CSE, Power Electronics, Structural Engineering, Industrial & Safety Engineering, Communication Systems."],
["Annapoorana Medical College & Hospitals","Veerapandi, Salem","Medical education and Allied Health Sciences including Critical Care, Radiography, Operation Theatre Technology, Medical Laboratory Technology and other programmes."],
["Vinayaka Mission's Kirupananda Variyar Medical College","Salem","Medical undergraduate and postgraduate programmes, subject to current approvals."],
["Vinayaka Mission's Sankarachariyar Dental College","Salem","Dental undergraduate and postgraduate programmes, subject to current approvals."],
["Vinayaka Mission's College of Physiotherapy","Salem","Physiotherapy undergraduate and postgraduate programmes, subject to current approvals."],
["Vinayaka Missions Aviation Academy","Salem","Aviation-related academic and training programmes. Confirm current programme availability."]
]
};
const colleges = Object.entries(collegeData).flatMap(([region, rows]) =>
  rows.map(([name, city, courses]) => ({ name, region, city, courses })));

document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);

  // Mobile menu
  const menuToggle = $("menuToggle"), navMenu = $("navMenu");
  const setMenu = open => {
    navMenu.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  };
  menuToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
  navMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  // Hide any missing image gracefully
  document.querySelectorAll("img").forEach(img => {
    const hide = () => img.closest("figure") ? img.closest("figure").classList.add("missing") : (img.hidden = true);
    if (img.complete && img.naturalWidth === 0 && img.loading !== "lazy") hide();
    img.addEventListener("error", hide);
  });

  // Directory
  const setDirectory = open => {
    $("directoryPanel").hidden = !open;
    $("directoryToggle").setAttribute("aria-expanded", String(open));
    $("toggleIcon").textContent = open ? "−" : "+";
  };
  $("directoryToggle").addEventListener("click", () => setDirectory($("directoryPanel").hidden));
  document.querySelectorAll("[data-open-directory]").forEach(a => a.addEventListener("click", () => setDirectory(true)));

  const escapeHTML = value => String(value).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));

  const card = c => `<article class="college-card">
    <h3>${escapeHTML(c.name)}</h3>
    <p class="college-location">${escapeHTML(c.city)}, ${escapeHTML(c.region)}</p>
    <div class="college-label">Courses Available</div>
    <p>${escapeHTML(c.courses)}</p>
  </article>`;

  function displayColleges() {
    const term = $("collegeSearch").value.toLowerCase().trim();
    const region = $("stateFilter").value;
    const found = colleges.filter(c =>
      (region === "all" || c.region === region) &&
      `${c.name} ${c.city} ${c.region} ${c.courses}`.toLowerCase().includes(term));
    $("directoryCount").textContent = `${found.length} college(s) found`;
    $("collegeList").innerHTML = Object.keys(collegeData).map(r => {
      const group = found.filter(c => c.region === r);
      return group.length ? `<section><h3 class="region-heading">${escapeHTML(r)}</h3><div class="college-grid">${group.map(card).join("")}</div></section>` : "";
    }).join("") || '<div class="no-results">No colleges found. Try another search.</div>';
  }
  $("collegeSearch").addEventListener("input", displayColleges);
  $("stateFilter").addEventListener("change", displayColleges);
  displayColleges();

  // WhatsApp enquiry
  $("enquiryForm").addEventListener("submit", event => {
    event.preventDefault();
    const value = id => $(id).value.trim();
    const name = value("studentName"), phone = value("studentPhone");
    const course = value("studentCourse"), state = value("studentState");
    const digits = phone.replace(/\D/g, "").length;
    let error = "", field = "";
    if (!name) [error, field] = ["Enter the student’s name.", "studentName"];
    else if (!/^[+\d\s()-]+$/.test(phone) || digits < 10 || digits > 13) [error, field] = ["Enter a valid phone number with at least 10 digits.", "studentPhone"];
    else if (!course) [error, field] = ["Select a course.", "studentCourse"];
    else if (!state) [error, field] = ["Select a preferred state.", "studentState"];
    $("formError").textContent = error;
    if (error) return $(field).focus();

    const text = `Hello MV Admissions & Careers Hub,

I would like to enquire about admissions.

Student Name: ${name}

Phone Number: ${phone}

Interested Course: ${course}

Preferred State: ${state}

Message: ${value("studentMessage")}

Please provide admission guidance.`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
  });
});
