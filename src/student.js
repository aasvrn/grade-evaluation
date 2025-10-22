const marks = require('./marks');

/**
 * Student class for managing individual student data and grade calculations
 */
class Student {
    /**
     * Create a new Student instance
     * @param {string} name - Student's name
     * @param {Object} subjects - Object containing subject marks
     * @param {number} subjects.math - Math marks
     * @param {number} subjects.english - English marks
     * @param {number} subjects.science - Science marks
     * @param {number} subjects.social - Social studies marks
     * @param {number} subjects.language - Language marks
     */
    constructor(name, subjects = {}) {
        this.name = name;
        this.subjects = {
            math: subjects.math || 0,
            english: subjects.english || 0,
            science: subjects.science || 0,
            social: subjects.social || 0,
            language: subjects.language || 0
        };
        this.totalMarks = null;
        this.averageMarks = null;
        this.grade = null;
    }

    /**
     * Set marks for a specific subject
     * @param {string} subject - Subject name
     * @param {number} mark - Mark value
     */
    setSubjectMark(subject, mark) {
        if (this.subjects.hasOwnProperty(subject)) {
            if (typeof mark === 'number' && mark >= 0 && mark <= 100) {
                this.subjects[subject] = mark;
                // Reset calculated values when marks change
                this.totalMarks = null;
                this.averageMarks = null;
                this.grade = null;
            } else {
                throw new Error(`Invalid mark for ${subject}. Mark must be a number between 0 and 100.`);
            }
        } else {
            throw new Error(`Invalid subject: ${subject}`);
        }
    }

    /**
     * Get marks for a specific subject
     * @param {string} subject - Subject name
     * @returns {number} Mark value
     */
    getSubjectMark(subject) {
        if (this.subjects.hasOwnProperty(subject)) {
            return this.subjects[subject];
        } else {
            throw new Error(`Invalid subject: ${subject}`);
        }
    }

    /**
     * Set all subject marks at once
     * @param {Object} subjects - Object containing all subject marks
     */
    setAllMarks(subjects) {
        const validSubjects = ['math', 'english', 'science', 'social', 'language'];
        
        for (const subject of validSubjects) {
            if (subjects[subject] !== undefined) {
                this.setSubjectMark(subject, subjects[subject]);
            }
        }
    }

    /**
     * Calculate total marks using the existing marks module
     * @returns {Promise<number>} Promise resolving to total marks
     */
    async calculateTotalMarks() {
        try {
            const total = await marks.calculateTotalMarks(
                this.subjects.math,
                this.subjects.english,
                this.subjects.science,
                this.subjects.social,
                this.subjects.language
            );
            this.totalMarks = total;
            return total;
        } catch (error) {
            throw new Error(`Error calculating total marks: ${error}`);
        }
    }

    /**
     * Calculate average marks using the existing marks module
     * @returns {Promise<number>} Promise resolving to average marks
     */
    async calculateAverageMarks() {
        try {
            if (this.totalMarks === null) {
                await this.calculateTotalMarks();
            }
            const average = await marks.calculateAverageMarks(this.totalMarks);
            this.averageMarks = average;
            return average;
        } catch (error) {
            throw new Error(`Error calculating average marks: ${error}`);
        }
    }

    /**
     * Calculate grade using the existing marks module
     * @returns {Promise<string>} Promise resolving to grade
     */
    async calculateGrade() {
        try {
            if (this.averageMarks === null) {
                await this.calculateAverageMarks();
            }
            const grade = await marks.calculateGrade(this.averageMarks);
            this.grade = grade;
            return grade;
        } catch (error) {
            throw new Error(`Error calculating grade: ${error}`);
        }
    }

    /**
     * Calculate all metrics (total, average, grade) in sequence
     * @returns {Promise<Object>} Promise resolving to object with all calculated values
     */
    async calculateAllMetrics() {
        try {
            const total = await this.calculateTotalMarks();
            const average = await this.calculateAverageMarks();
            const grade = await this.calculateGrade();
            
            return {
                totalMarks: total,
                averageMarks: average,
                grade: grade
            };
        } catch (error) {
            throw new Error(`Error calculating metrics: ${error}`);
        }
    }

    /**
     * Generate a formatted report for the student
     * @returns {Promise<string>} Promise resolving to formatted report string
     */
    async generateReport() {
        try {
            await this.calculateAllMetrics();
            
            const report = `
╔══════════════════════════════════════════════════════════════╗
║                        STUDENT REPORT                        ║
╠══════════════════════════════════════════════════════════════╣
║ Name: ${this.name.padEnd(52)} ║
║                                                              ║
║ SUBJECT MARKS:                                               ║
║ • Math:         ${this.subjects.math.toString().padStart(3)} / 100                                    ║
║ • English:      ${this.subjects.english.toString().padStart(3)} / 100                                    ║
║ • Science:      ${this.subjects.science.toString().padStart(3)} / 100                                    ║
║ • Social:       ${this.subjects.social.toString().padStart(3)} / 100                                    ║
║ • Language:     ${this.subjects.language.toString().padStart(3)} / 100                                    ║
║                                                              ║
║ CALCULATED RESULTS:                                          ║
║ • Total Marks:  ${this.totalMarks.toString().padStart(3)} / 500                                    ║
║ • Average:      ${this.averageMarks.toFixed(2).padStart(6)}%                                      ║
║ • Final Grade:  ${this.grade.padEnd(3)}                                             ║
╚══════════════════════════════════════════════════════════════╝
            `.trim();
            
            return report;
        } catch (error) {
            throw new Error(`Error generating report: ${error}`);
        }
    }

    /**
     * Get a simple summary object
     * @returns {Promise<Object>} Promise resolving to summary object
     */
    async getSummary() {
        try {
            await this.calculateAllMetrics();
            
            return {
                name: this.name,
                subjects: { ...this.subjects },
                totalMarks: this.totalMarks,
                averageMarks: parseFloat(this.averageMarks.toFixed(2)),
                grade: this.grade
            };
        } catch (error) {
            throw new Error(`Error getting summary: ${error}`);
        }
    }

    /**
     * Validate all subject marks
     * @returns {boolean} True if all marks are valid
     */
    validateMarks() {
        const subjects = Object.values(this.subjects);
        return subjects.every(mark => 
            typeof mark === 'number' && 
            mark >= 0 && 
            mark <= 100 && 
            !isNaN(mark)
        );
    }

    /**
     * Check if student has passing grades (average >= 50)
     * @returns {Promise<boolean>} Promise resolving to pass/fail status
     */
    async isPassing() {
        try {
            if (this.averageMarks === null) {
                await this.calculateAverageMarks();
            }
            return this.averageMarks >= 50;
        } catch (error) {
            throw new Error(`Error checking pass status: ${error}`);
        }
    }

    /**
     * Get grade point average (GPA) on 4.0 scale
     * @returns {Promise<number>} Promise resolving to GPA
     */
    async getGPA() {
        try {
            if (this.grade === null) {
                await this.calculateGrade();
            }
            
            const gradePoints = {
                'A+': 4.0,
                'A': 3.7,
                'B': 3.0,
                'C': 2.0,
                'E': 1.0,
                'F': 0.0
            };
            
            return gradePoints[this.grade] || 0.0;
        } catch (error) {
            throw new Error(`Error calculating GPA: ${error}`);
        }
    }
}

module.exports = Student;