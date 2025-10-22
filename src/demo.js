const GradeEvaluationSystem = require('./gradeEvaluationSystem');
const Student = require('./student');

/**
 * Demonstration of the Grade Evaluation System
 */
async function demonstrateGradeEvaluationSystem() {
    console.log('🎓 Grade Evaluation System Demonstration\n');
    console.log('=' .repeat(60));

    try {
        // Create a new grade evaluation system
        const gradeSystem = new GradeEvaluationSystem();

        // Sample student data
        const sampleStudents = [
            {
                name: 'Alice Johnson',
                subjects: { math: 95, english: 88, science: 92, social: 90, language: 94 }
            },
            {
                name: 'Bob Smith',
                subjects: { math: 78, english: 82, science: 75, social: 80, language: 85 }
            },
            {
                name: 'Charlie Brown',
                subjects: { math: 65, english: 70, science: 68, social: 72, language: 69 }
            },
            {
                name: 'Diana Prince',
                subjects: { math: 88, english: 91, science: 87, social: 89, language: 92 }
            },
            {
                name: 'Edward Wilson',
                subjects: { math: 45, english: 52, science: 48, social: 50, language: 55 }
            },
            {
                name: 'Fiona Davis',
                subjects: { math: 25, english: 30, science: 28, social: 35, language: 32 }
            }
        ];

        console.log('📝 Adding students to the system...\n');

        // Add students to the system
        for (const studentData of sampleStudents) {
            const student = gradeSystem.addStudent(studentData.name, studentData.subjects);
            console.log(`✅ Added: ${student.name}`);
        }

        console.log(`\n📊 Total students in system: ${gradeSystem.getStudentCount()}\n`);

        // Demonstrate individual student functionality
        console.log('👤 Individual Student Example:\n');
        const alice = gradeSystem.findStudent('Alice Johnson');
        if (alice) {
            console.log('📋 Alice\'s Individual Report:');
            const aliceReport = await alice.generateReport();
            console.log(aliceReport);

            console.log('\n📈 Alice\'s Additional Metrics:');
            const gpa = await alice.getGPA();
            const isPassing = await alice.isPassing();
            console.log(`GPA (4.0 scale): ${gpa}`);
            console.log(`Passing Status: ${isPassing ? 'PASS' : 'FAIL'}`);
        }

        console.log('\n' + '='.repeat(60));

        // Generate and display class report
        console.log('\n📊 CLASS REPORT:\n');
        const classReport = await gradeSystem.generateClassReport();
        console.log(classReport);

        console.log('\n' + '='.repeat(60));

        // Display class statistics
        console.log('\n📈 CLASS STATISTICS:\n');
        const stats = await gradeSystem.getClassStatistics();
        
        console.log(`Total Students: ${stats.totalStudents}`);
        console.log(`Valid Students: ${stats.validStudents}`);
        console.log(`Class Average: ${stats.classAverage.toFixed(2)}%`);
        console.log(`Highest Average: ${stats.highestAverage.toFixed(2)}%`);
        console.log(`Lowest Average: ${stats.lowestAverage.toFixed(2)}%`);
        console.log(`Passing Rate: ${stats.passingRate.toFixed(1)}%`);

        console.log('\nSubject Averages:');
        Object.entries(stats.subjectAverages).forEach(([subject, average]) => {
            console.log(`  ${subject.charAt(0).toUpperCase() + subject.slice(1)}: ${average.toFixed(2)}`);
        });

        console.log('\nGrade Distribution:');
        Object.entries(stats.gradeDistribution).forEach(([grade, count]) => {
            const percentage = ((count / stats.validStudents) * 100).toFixed(1);
            console.log(`  ${grade}: ${count} students (${percentage}%)`);
        });

        console.log('\n' + '='.repeat(60));

        // Demonstrate filtering by grade
        console.log('\n🏆 STUDENTS BY GRADE:\n');
        const grades = ['A+', 'A', 'B', 'C', 'E', 'F'];
        
        for (const grade of grades) {
            const studentsWithGrade = await gradeSystem.getStudentsByGrade(grade);
            if (studentsWithGrade.length > 0) {
                console.log(`${grade} Grade Students:`);
                studentsWithGrade.forEach(student => {
                    console.log(`  - ${student.name}`);
                });
                console.log('');
            }
        }

        console.log('='.repeat(60));

        // Demonstrate file export functionality
        console.log('\n💾 FILE EXPORT DEMONSTRATION:\n');
        
        try {
            await gradeSystem.exportToJSON('sample_class_data.json');
            await gradeSystem.exportClassReportToFile('sample_class_report.txt');
            console.log('✅ Files exported successfully!');
        } catch (error) {
            console.log(`❌ Export error: ${error.message}`);
        }

        console.log('\n' + '='.repeat(60));

        // Demonstrate individual student operations
        console.log('\n🔧 INDIVIDUAL STUDENT OPERATIONS:\n');
        
        // Create a new student manually
        const newStudent = new Student('Grace Lee', {
            math: 85,
            english: 88,
            science: 82,
            social: 87,
            language: 90
        });

        console.log('Creating new student: Grace Lee');
        const graceSummary = await newStudent.getSummary();
        console.log('Grace\'s Summary:', JSON.stringify(graceSummary, null, 2));

        // Modify a student's marks
        console.log('\nModifying Bob\'s English score from 82 to 90...');
        const bob = gradeSystem.findStudent('Bob Smith');
        if (bob) {
            bob.setSubjectMark('english', 90);
            const newSummary = await bob.getSummary();
            console.log(`Bob's new average: ${newSummary.averageMarks}%`);
            console.log(`Bob's new grade: ${newSummary.grade}`);
        }

        console.log('\n' + '='.repeat(60));

        // Error handling demonstration
        console.log('\n⚠️  ERROR HANDLING DEMONSTRATION:\n');
        
        try {
            // Try to create a student with invalid marks
            const invalidStudent = new Student('Invalid Student');
            invalidStudent.setSubjectMark('math', 150); // This should fail
        } catch (error) {
            console.log(`✅ Caught expected error: ${error.message}`);
        }

        try {
            // Try to set marks for invalid subject
            const testStudent = new Student('Test Student');
            testStudent.setSubjectMark('invalidSubject', 85); // This should fail
        } catch (error) {
            console.log(`✅ Caught expected error: ${error.message}`);
        }

        console.log('\n🎉 Demonstration completed successfully!');
        console.log('\nThe Grade Evaluation System provides:');
        console.log('✓ Individual student management');
        console.log('✓ Comprehensive grade calculations');
        console.log('✓ Class-wide reporting and statistics');
        console.log('✓ File import/export capabilities');
        console.log('✓ Robust error handling');
        console.log('✓ Flexible data manipulation');

    } catch (error) {
        console.error('❌ Demonstration failed:', error.message);
        console.error(error.stack);
    }
}

// Run the demonstration if this file is executed directly
if (require.main === module) {
    demonstrateGradeEvaluationSystem();
}

module.exports = { demonstrateGradeEvaluationSystem };