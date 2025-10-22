# 🎓 Grade Evaluation System

A comprehensive Node.js application for processing and evaluating high school student exam results. This system provides robust grade calculations, student management, and detailed reporting capabilities.

## 📋 Table of Contents

- [Features](#-features)
- [Installation](#-installation)
- [Quick Start](#-quick-start)
- [API Documentation](#-api-documentation)
- [Usage Examples](#-usage-examples)
- [Testing](#-testing)
- [File Structure](#-file-structure)
- [Grade Calculation Logic](#-grade-calculation-logic)
- [Error Handling](#-error-handling)
- [Contributing](#-contributing)

## ✨ Features

### Core Functionality
- **Individual Student Management**: Create, modify, and track individual student records
- **Comprehensive Grade Calculations**: Automatic calculation of total marks, averages, and letter grades
- **Class-wide Reporting**: Generate detailed reports for entire classes
- **Data Export/Import**: JSON and text file support for data persistence
- **Statistical Analysis**: Class statistics, grade distributions, and performance metrics

### Advanced Features
- **GPA Calculation**: 4.0 scale GPA computation
- **Grade Filtering**: Filter students by specific grades
- **Subject Analysis**: Individual subject performance tracking
- **Error Handling**: Robust validation and error management
- **Flexible Data Input**: Support for partial data and dynamic updates

## 🚀 Installation

1. **Clone or download the project**
2. **Navigate to the project directory**
3. **Install dependencies**:
   ```bash
   npm install
   ```

## 🏃‍♂️ Quick Start

### Basic Usage

```javascript
const GradeEvaluationSystem = require('./src/gradeEvaluationSystem');

// Create a new grade evaluation system
const gradeSystem = new GradeEvaluationSystem();

// Add a student
const student = gradeSystem.addStudent('John Doe', {
    math: 85,
    english: 90,
    science: 78,
    social: 82,
    language: 88
});

// Generate individual report
const report = await student.generateReport();
console.log(report);

// Generate class report
const classReport = await gradeSystem.generateClassReport();
console.log(classReport);
```

### Run the Demonstration

```bash
node src/demo.js
```

This will run a comprehensive demonstration showing all system features with sample data.

## 📚 API Documentation

### Student Class

#### Constructor
```javascript
new Student(name, subjects)
```
- `name` (string): Student's name
- `subjects` (object): Object containing subject marks

#### Methods

##### `setSubjectMark(subject, mark)`
Set marks for a specific subject (0-100).

##### `calculateTotalMarks()`
Returns a Promise resolving to total marks across all subjects.

##### `calculateAverageMarks()`
Returns a Promise resolving to average marks percentage.

##### `calculateGrade()`
Returns a Promise resolving to letter grade (A+, A, B, C, E, F).

##### `generateReport()`
Returns a Promise resolving to a formatted individual student report.

##### `getSummary()`
Returns a Promise resolving to a summary object with all calculated metrics.

##### `getGPA()`
Returns a Promise resolving to GPA on 4.0 scale.

##### `isPassing()`
Returns a Promise resolving to boolean indicating if student is passing (≥50%).

### GradeEvaluationSystem Class

#### Constructor
```javascript
new GradeEvaluationSystem()
```

#### Methods

##### `addStudent(name, subjects)`
Add a new student to the system.

##### `removeStudent(name)`
Remove a student by name.

##### `findStudent(name)`
Find and return a student by name.

##### `generateClassReport()`
Generate a comprehensive class report with statistics and rankings.

##### `getClassStatistics()`
Get detailed class statistics including averages, distributions, and passing rates.

##### `exportToJSON(filename)`
Export all student data to a JSON file.

##### `exportClassReportToFile(filename)`
Export the class report to a text file.

##### `getStudentsByGrade(grade)`
Get all students with a specific grade.

## 💡 Usage Examples

### Individual Student Operations

```javascript
const Student = require('./src/student');

// Create a student
const student = new Student('Alice Johnson', {
    math: 95,
    english: 88,
    science: 92,
    social: 90,
    language: 94
});

// Calculate all metrics
const metrics = await student.calculateAllMetrics();
console.log(metrics);
// Output: { totalMarks: 459, averageMarks: 91.8, grade: 'A+' }

// Modify marks
student.setSubjectMark('math', 98);

// Generate report
const report = await student.generateReport();
console.log(report);
```

### Class Management

```javascript
const GradeEvaluationSystem = require('./src/gradeEvaluationSystem');

const system = new GradeEvaluationSystem();

// Add multiple students
const students = [
    { name: 'Alice', subjects: { math: 95, english: 88, science: 92, social: 90, language: 94 } },
    { name: 'Bob', subjects: { math: 78, english: 82, science: 75, social: 80, language: 85 } }
];

students.forEach(data => system.addStudent(data.name, data.subjects));

// Get class statistics
const stats = await system.getClassStatistics();
console.log(`Class Average: ${stats.classAverage.toFixed(2)}%`);
console.log(`Passing Rate: ${stats.passingRate.toFixed(1)}%`);

// Export data
await system.exportToJSON('class_data.json');
await system.exportClassReportToFile('class_report.txt');
```

### Error Handling

```javascript
try {
    const student = new Student('Test Student');
    student.setSubjectMark('math', 150); // Invalid mark
} catch (error) {
    console.log(error.message); // "Invalid mark for math. Mark must be a number between 0 and 100."
}

try {
    const student = new Student('Test Student');
    student.setSubjectMark('invalidSubject', 85); // Invalid subject
} catch (error) {
    console.log(error.message); // "Invalid subject: invalidSubject"
}
```

## 🧪 Testing

Run the test suite to ensure all functionality works correctly:

```bash
npm test
```

The test suite includes:
- ✅ Grade calculation accuracy tests
- ✅ Error handling validation
- ✅ Edge case handling
- ✅ Promise-based async operations

All tests must pass with 100% success rate.

## 📁 File Structure

```
grade-evaluation-master/
├── src/
│   ├── marks.js                 # Core calculation functions (original)
│   ├── student.js               # Student class implementation
│   ├── gradeEvaluationSystem.js # System management class
│   └── demo.js                  # Comprehensive demonstration
├── test/
│   └── marks.spec.js           # Test specifications
├── package.json                # Project dependencies
├── package-lock.json          # Dependency lock file
└── README.md                  # This documentation
```

## 📊 Grade Calculation Logic

The system uses the following grade boundaries:

| Grade | Average Range | GPA (4.0) | Description |
|-------|---------------|-----------|-------------|
| A+    | 90-100%       | 4.0       | Excellent   |
| A     | 80-89%        | 3.7       | Very Good   |
| B     | 70-79%        | 3.0       | Good        |
| C     | 60-69%        | 2.0       | Satisfactory|
| E     | 50-59%        | 1.0       | Pass        |
| F     | 0-49%         | 0.0       | Fail        |

### Calculation Process

1. **Total Marks**: Sum of all five subject marks (Math, English, Science, Social, Language)
2. **Average Marks**: Total marks divided by 5 subjects
3. **Grade Assignment**: Based on average percentage using the table above
4. **GPA Calculation**: Converted to 4.0 scale for standardization

## ⚠️ Error Handling

The system includes comprehensive error handling for:

- **Invalid Marks**: Marks must be numbers between 0-100
- **Missing Data**: Null or undefined values are properly handled
- **Invalid Subjects**: Only predefined subjects are accepted
- **File Operations**: Proper error handling for import/export operations
- **Calculation Errors**: Graceful handling of calculation failures

## 🔧 Performance Considerations

- **Efficient Processing**: Optimized for large student datasets
- **Memory Management**: Proper cleanup and resource management
- **Async Operations**: Non-blocking Promise-based calculations
- **Modular Design**: Clean separation of concerns for maintainability

## 📝 Best Practices

- Always validate input data before processing
- Use async/await for all calculation operations
- Handle errors gracefully with try-catch blocks
- Export data regularly for backup purposes
- Follow the established naming conventions

## 🤝 Contributing

1. Maintain the existing folder structure
2. All code must reside in the `src/` folder
3. Ensure 100% test pass rate with `npm test`
4. Follow JavaScript best practices and consistent coding style
5. Add comprehensive documentation for new features

## 📄 License

This project is part of an educational assignment. Please follow your institution's guidelines for code usage and submission.
