# CGPA Calculator

## Overview

CGPA Calculator is a responsive web application developed using HTML, CSS, and JavaScript that enables students to calculate their semester GPA, maintain semester-wise academic records, compute a running CGPA, and estimate their final CGPA using a future semester prediction feature.

The application is designed to provide an intuitive interface for tracking academic performance while accurately calculating cumulative grade point averages across multiple semesters.

---

## Features

- Add subjects with credits and grades
- Calculate Semester GPA
- Save multiple semesters
- Maintain semester-wise academic history
- Calculate Running CGPA using weighted credits
- Display total earned credits
- Delete individual subjects
- Delete saved semesters
- Predict future CGPA based on expected semester GPA
- Reset all data
- Responsive and modern user interface

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- CSS Grid
- CSS Flexbox
- Glassmorphism UI
- Responsive Web Design

---

## Project Structure

```
cgpa-calculator/
│
├── index.html
├── style.css
├── script.js
├── README.md
```

---

## How It Works

### 1. Add Subjects

Enter the subject name, credits, and grade for each course completed in the current semester.

### 2. Calculate Semester GPA

The application calculates the semester GPA using the formula:

```
Semester GPA = Σ(Credit × Grade Point) / Σ(Credits)
```

### 3. Save Semester

After calculating the GPA, save the semester to maintain a semester-wise academic history.

### 4. Running CGPA

The application automatically calculates the cumulative CGPA using the weighted average of all saved semesters.

### 5. Future CGPA Prediction

Enter the number of remaining semesters and the expected GPA to estimate the final CGPA at graduation.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/Hasini38/cgpa-calculator.git
```

Navigate to the project directory:

```bash
cd cgpa-calculator
```

Open the `index.html` file in any modern web browser.

No additional dependencies or installation are required.

---

## Screenshots

Project screenshots can be added here.

```
screenshots/
    home.png
    semester-history.png
    prediction.png
```

---

## Future Enhancements

- Edit existing subjects
- Export semester history as PDF
- Export academic data as Excel
- Local Storage support
- User authentication
- GPA analytics dashboard
- Interactive charts and graphs
- Dark mode

---

## Learning Outcomes

This project demonstrates practical implementation of:

- DOM Manipulation
- Event Handling
- Dynamic Table Rendering
- Array and Object Manipulation
- GPA and CGPA Calculation Algorithms
- Responsive UI Design
- JavaScript Functions
- State Management

---

## Author

**Hasini Penmetsa**

GitHub: https://github.com/Hasini38

---

## License

This project is intended for educational and academic purposes.
