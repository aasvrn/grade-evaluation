const Student = require('./student');
const fs = require('fs').promises;
const path = require('path');

/**
 * Grade Evaluation System for managing multiple students
 */
class GradeEvaluationSystem {
    constructor() {
        this.students = [];
    }

    /**
     * Add a student to the system
     * @param {string} name - Student name
     * @param {Object} subjects - Subject marks object
     * @returns {Student} The created student instance
     */
    addStudent(name, subjects = {}) {
        if (!name || typeof name !== 'string') {
            throw new Error('Student name is required and must be a string');
        }

        const student = new Student(name, subjects);
        this.students.push(student);
        return student;
    }

    /**
     * Remove a student from the system
     * @param {string} name - Student name to remove
     * @returns {boolean} True if student was removed, false if not found
     */
    removeStudent(name) {
        const index = this.students.findIndex(student => student.name === name);
        if (index !== -1) {
            this.students.splice(index, 1);
            return true;
        }
        return false;
    }

    /**
     * Find a student by name
     * @param {string} name - Student name
     * @returns {Student|null} Student instance or null if not found
     */
    findStudent(name) {
        return this.students.find(student => student.name === name) || null;
    }

    /**
     * Get all students
     * @returns {Student[]} Array of all students
     */
    getAllStudents() {
        return [...this.students];
    }

    /**
     * Calculate metrics for all students
     * @returns {Promise<Object[]>} Promise resolving to array of student summaries
     */
    async calculateAllStudentMetrics() {
        const results = [];
        
        for (const student of this.students) {
            try {
                const summary = await student.getSummary();
                results.push(summary);
            } catch (error) {
                results.push({
                    name: student.name,
                    error: error.message
                });
            }
        }
        
        return results;
    }

    /**
     * Generate a comprehensive class report
     * @returns {Promise<string>} Promise resolving to formatted class report
     */
    async generateClassReport() {
        if (this.students.length === 0) {
            return 'No students in the system.';
        }

        const studentSummaries = await this.calculateAllStudentMetrics();
        const validStudents = studentSummaries.filter(s => !s.error);
        
        if (validStudents.length === 0) {
            return 'No valid student data available for report generation.';
        }

        // Calculate class statistics
        const totalStudents = validStudents.length;
        const classAverage = validStudents.reduce((sum, s) => sum + s.averageMarks, 0) / totalStudents;
        const highestScore = Math.max(...validStudents.map(s => s.averageMarks));
        const lowestScore = Math.min(...validStudents.map(s => s.averageMarks));
        
        // Grade distribution
        const gradeDistribution = {};
        validStudents.forEach(s => {
            gradeDistribution[s.grade] = (gradeDistribution[s.grade] || 0) + 1;
        });

        // Sort students by average marks (descending)
        const sortedStudents = validStudents.sort((a, b) => b.averageMarks - a.averageMarks);

        let report = `
╔══════════════════════════════════════════════════════════════════════════════╗
║                              CLASS REPORT                                    ║
╠══════════════════════════════════════════════════════════════════════════════╣
║ Total Students: ${totalStudents.toString().padStart(3)}                                                      ║
║ Class Average:  ${classAverage.toFixed(2).padStart(6)}%                                                ║
║ Highest Score:  ${highestScore.toFixed(2).padStart(6)}%                                                ║
║ Lowest Score:   ${lowestScore.toFixed(2).padStart(6)}%                                                 ║
║                                                                              ║
║ GRADE DISTRIBUTION:                                                          ║`;

        // Add grade distribution
        const grades = ['A+', 'A', 'B', 'C', 'E', 'F'];
        grades.forEach(grade => {
            const count = gradeDistribution[grade] || 0;
            const percentage = totalStudents > 0 ? ((count / totalStudents) * 100).toFixed(1) : '0.0';
            report += `\n║ ${grade.padEnd(2)}: ${count.toString().padStart(3)} students (${percentage.padStart(5)}%)                                        ║`;
        });

        report += `\n║                                                                              ║
║ INDIVIDUAL STUDENT RESULTS:                                                  ║
╠══════════════════════════════════════════════════════════════════════════════╣`;

        // Add individual student results
        sortedStudents.forEach((student, index) => {
            const rank = index + 1;
            report += `\n║ ${rank.toString().padStart(2)}. ${student.name.padEnd(20)} | Total: ${student.totalMarks.toString().padStart(3)} | Avg: ${student.averageMarks.toFixed(2).padStart(6)}% | Grade: ${student.grade.padEnd(2)} ║`;
        });

        report += `\n╚══════════════════════════════════════════════════════════════════════════════╝`;

        return report;
    }

    /**
     * Generate individual reports for all students
     * @returns {Promise<string[]>} Promise resolving to array of individual reports
     */
    async generateAllIndividualReports() {
        const reports = [];
        
        for (const student of this.students) {
            try {
                const report = await student.generateReport();
                reports.push(report);
            } catch (error) {
                reports.push(`Error generating report for ${student.name}: ${error.message}`);
            }
        }
        
        return reports;
    }

    /**
     * Export class data to JSON file
     * @param {string} filename - Output filename
     * @returns {Promise<void>} Promise resolving when file is written
     */
    async exportToJSON(filename = 'class_data.json') {
        try {
            const data = await this.calculateAllStudentMetrics();
            const jsonData = {
                exportDate: new Date().toISOString(),
                totalStudents: this.students.length,
                students: data
            };
            
            await fs.writeFile(filename, JSON.stringify(jsonData, null, 2));
            console.log(`Data exported to ${filename}`);
        } catch (error) {
            throw new Error(`Error exporting to JSON: ${error.message}`);
        }
    }

    /**
     * Export class report to text file
     * @param {string} filename - Output filename
     * @returns {Promise<void>} Promise resolving when file is written
     */
    async exportClassReportToFile(filename = 'class_report.txt') {
        try {
            const report = await this.generateClassReport();
            await fs.writeFile(filename, report);
            console.log(`Class report exported to ${filename}`);
        } catch (error) {
            throw new Error(`Error exporting class report: ${error.message}`);
        }
    }

    /**
     * Import student data from JSON file
     * @param {string} filename - Input filename
     * @returns {Promise<number>} Promise resolving to number of students imported
     */
    async importFromJSON(filename) {
        try {
            const data = await fs.readFile(filename, 'utf8');
            const jsonData = JSON.parse(data);
            
            let importedCount = 0;
            
            if (jsonData.students && Array.isArray(jsonData.students)) {
                for (const studentData of jsonData.students) {
                    if (studentData.name && studentData.subjects) {
                        this.addStudent(studentData.name, studentData.subjects);
                        importedCount++;
                    }
                }
            }
            
            console.log(`Imported ${importedCount} students from ${filename}`);
            return importedCount;
        } catch (error) {
            throw new Error(`Error importing from JSON: ${error.message}`);
        }
    }

    /**
     * Get students by grade
     * @param {string} grade - Grade to filter by
     * @returns {Promise<Student[]>} Promise resolving to array of students with specified grade
     */
    async getStudentsByGrade(grade) {
        const studentsWithGrade = [];
        
        for (const student of this.students) {
            try {
                await student.calculateGrade();
                if (student.grade === grade) {
                    studentsWithGrade.push(student);
                }
            } catch (error) {
                // Skip students with calculation errors
                continue;
            }
        }
        
        return studentsWithGrade;
    }

    /**
     * Get class statistics
     * @returns {Promise<Object>} Promise resolving to statistics object
     */
    async getClassStatistics() {
        const studentSummaries = await this.calculateAllStudentMetrics();
        const validStudents = studentSummaries.filter(s => !s.error);
        
        if (validStudents.length === 0) {
            return {
                totalStudents: this.students.length,
                validStudents: 0,
                error: 'No valid student data available'
            };
        }

        const averages = validStudents.map(s => s.averageMarks);
        const totals = validStudents.map(s => s.totalMarks);
        
        // Grade distribution
        const gradeDistribution = {};
        validStudents.forEach(s => {
            gradeDistribution[s.grade] = (gradeDistribution[s.grade] || 0) + 1;
        });

        // Subject averages
        const subjectAverages = {};
        const subjects = ['math', 'english', 'science', 'social', 'language'];
        subjects.forEach(subject => {
            const subjectMarks = validStudents.map(s => s.subjects[subject]);
            subjectAverages[subject] = subjectMarks.reduce((sum, mark) => sum + mark, 0) / validStudents.length;
        });

        return {
            totalStudents: this.students.length,
            validStudents: validStudents.length,
            classAverage: averages.reduce((sum, avg) => sum + avg, 0) / validStudents.length,
            highestAverage: Math.max(...averages),
            lowestAverage: Math.min(...averages),
            highestTotal: Math.max(...totals),
            lowestTotal: Math.min(...totals),
            gradeDistribution,
            subjectAverages,
            passingRate: (validStudents.filter(s => s.averageMarks >= 50).length / validStudents.length) * 100
        };
    }

    /**
     * Clear all students from the system
     */
    clearAllStudents() {
        this.students = [];
    }

    /**
     * Get total number of students
     * @returns {number} Number of students in the system
     */
    getStudentCount() {
        return this.students.length;
    }
}

module.exports = GradeEvaluationSystem;