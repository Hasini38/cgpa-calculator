// ======================================
// DOM Elements
// ======================================

const subjectName = document.getElementById("subjectName");
const credits = document.getElementById("credits");
const grade = document.getElementById("grade");

const addBtn = document.getElementById("addBtn");
const calculateBtn = document.getElementById("calculateBtn");
const saveSemesterBtn = document.getElementById("saveSemesterBtn");
const resetBtn = document.getElementById("resetBtn");
const predictBtn = document.getElementById("predictBtn");

const subjectTable = document.getElementById("subjectTable");

const semesterGPA = document.getElementById("semesterGPA");
const overallCGPA = document.getElementById("overallCGPA");
const totalCreditsDisplay = document.getElementById("totalCredits");

const semesterHistory = document.getElementById("semesterHistory");

const futureSemesters = document.getElementById("futureSemesters");
const expectedGPA = document.getElementById("expectedGPA");
const predictedCGPA = document.getElementById("predictedCGPA");

// ======================================
// Arrays
// ======================================

// Current semester subjects
let subjects = [];

// Saved semesters
let semesters = [];

// ======================================
// Add Subject
// ======================================

addBtn.addEventListener("click", addSubject);

function addSubject() {

    const name = subjectName.value.trim();
    const credit = Number(credits.value);
    const gradePoint = Number(grade.value);

    if (name === "" || credit <= 0 || grade.value === "") {

        alert("Please fill all the fields.");

        return;

    }

    subjects.push({

        name: name,
        credits: credit,
        grade: gradePoint

    });

    renderTable();

    clearInputs();

}

// ======================================
// Render Subject Table
// ======================================

function renderTable() {

    subjectTable.innerHTML = "";

    subjects.forEach((subject, index) => {

        const gradePoints = subject.credits * subject.grade;

        subjectTable.innerHTML += `

        <tr>

            <td>${subject.name}</td>

            <td>${subject.credits}</td>

            <td>${subject.grade}</td>

            <td>${gradePoints}</td>

            <td>

                <button
                    class="delete-btn"
                    onclick="deleteSubject(${index})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// ======================================
// Delete Subject
// ======================================

function deleteSubject(index){

    subjects.splice(index,1);

    renderTable();

}

// ======================================
// Clear Inputs
// ======================================

function clearInputs(){

    subjectName.value = "";

    credits.value = "";

    grade.value = "";

}

// ======================================
// Calculate Semester GPA
// ======================================

calculateBtn.addEventListener("click", calculateSemesterGPA);

function calculateSemesterGPA(){

    if(subjects.length === 0){

        alert("Please add at least one subject.");

        return;

    }

    let totalCredits = 0;
    let totalGradePoints = 0;

    subjects.forEach(subject=>{

        totalCredits += subject.credits;

        totalGradePoints += subject.credits * subject.grade;

    });

    const gpa = totalGradePoints / totalCredits;

    semesterGPA.innerText = gpa.toFixed(2);

    totalCreditsDisplay.innerText = totalCredits;

}

// ======================================
// Save Semester
// ======================================

saveSemesterBtn.addEventListener("click", saveSemester);

function saveSemester(){

    if(subjects.length === 0){

        alert("Please calculate and add subjects first.");

        return;

    }

    let totalCredits = 0;
    let totalGradePoints = 0;

    subjects.forEach(subject=>{

        totalCredits += subject.credits;

        totalGradePoints += subject.credits * subject.grade;

    });

    const gpa = totalGradePoints / totalCredits;

    semesters.push({

        semesterNumber : semesters.length + 1,

        credits : totalCredits,

        gpa : gpa

    });

    renderSemesterHistory();

    calculateOverallCGPA();

    subjects = [];

    renderTable();

    semesterGPA.innerText = "0.00";

    totalCreditsDisplay.innerText = "0";

}

// ======================================
// Running CGPA
// ======================================

function calculateOverallCGPA(){

    if(semesters.length === 0){

        overallCGPA.innerText = "0.00";

        return;

    }

    let totalCredits = 0;

    let weightedPoints = 0;

    semesters.forEach(semester=>{

        totalCredits += semester.credits;

        weightedPoints += semester.gpa * semester.credits;

    });

    const cgpa = weightedPoints / totalCredits;

    overallCGPA.innerText = cgpa.toFixed(2);

}

// ======================================
// Semester History
// ======================================

function renderSemesterHistory(){

    semesterHistory.innerHTML = "";

    semesters.forEach((semester,index)=>{

        semesterHistory.innerHTML += `

        <div class="semester-card">

            <h3>

                Semester ${semester.semesterNumber}

            </h3>

            <p>

                GPA : <strong>${semester.gpa.toFixed(2)}</strong>

            </p>

            <p>

                Credits : <strong>${semester.credits}</strong>

            </p>

            <button

                class="delete-btn"

                onclick="deleteSemester(${index})">

                Delete Semester

            </button>

        </div>

        `;

    });

}

// ======================================
// Delete Semester
// ======================================

function deleteSemester(index){

    semesters.splice(index,1);

    semesters.forEach((semester,i)=>{

        semester.semesterNumber = i + 1;

    });

    renderSemesterHistory();

    calculateOverallCGPA();

    if(semesters.length===0){

        semesterHistory.innerHTML = `

        <p class="empty">

            No semester saved yet.

        </p>

        `;

    }

}

// ======================================
// Future CGPA Prediction
// ======================================

predictBtn.addEventListener("click", predictFutureCGPA);

function predictFutureCGPA(){

    if(semesters.length === 0){

        alert("Please save at least one semester first.");

        return;

    }

    const remaining = Number(futureSemesters.value);

    const expected = Number(expectedGPA.value);

    if(remaining <= 0 || expected <= 0){

        alert("Enter valid values.");

        return;

    }

    let totalCredits = 0;

    let totalGradePoints = 0;

    semesters.forEach(semester=>{

        totalCredits += semester.credits;

        totalGradePoints += semester.gpa * semester.credits;

    });

    // Assume future semesters have the same average credits
    const averageCredits = totalCredits / semesters.length;

    for(let i=0;i<remaining;i++){

        totalCredits += averageCredits;

        totalGradePoints += expected * averageCredits;

    }

    const futureCGPA = totalGradePoints / totalCredits;

    predictedCGPA.innerText = futureCGPA.toFixed(2);

}

// ======================================
// Reset
// ======================================

resetBtn.addEventListener("click", resetApplication);

function resetApplication(){

    subjects = [];

    semesters = [];

    renderTable();

    semesterGPA.innerText = "0.00";

    overallCGPA.innerText = "0.00";

    totalCreditsDisplay.innerText = "0";

    predictedCGPA.innerText = "0.00";

    futureSemesters.value = "";

    expectedGPA.value = "";

    clearInputs();

    semesterHistory.innerHTML = `

        <p class="empty">

            No semester saved yet.

        </p>

    `;

}

// ======================================
// Initial Screen
// ======================================

window.onload = ()=>{

    semesterHistory.innerHTML = `

        <p class="empty">

            No semester saved yet.

        </p>

    `;

};