// Define a function to calculate the total marks and return a promise 
const calculateTotalMarks = (math,english,science,social,language) =>{
    return new Promise((resolve,reject)=>{
        // Check if any marks are undefined or null
        if(math === undefined || english === undefined || science === undefined || social === undefined || language === undefined) {
            reject('Null values for marks');
        } else {
            const total = math + english + science + social + language;
            resolve(total);
        }
    }) 
}
// Define a function to calculate average marks and return a promise
const calculateAverageMarks = (totalMarks) =>{
    return new Promise((resolve,reject)=>{
        const average = totalMarks / 5; // 5 subjects
        resolve(average);
    }) 
}
// Define a function to calculate grade and return a promise
const calculateGrade = (averageMarks)=>{
    return new Promise((resolve,reject)=>{
        let grade;
        if(averageMarks >= 90) {
            grade = 'A+';
        } else if(averageMarks >= 80) {
            grade = 'A';
        } else if(averageMarks >= 70) {
            grade = 'B';
        } else if(averageMarks >= 60) {
            grade = 'C';
        } else if(averageMarks >= 50) {
            grade = 'E';
        } else {
            grade = 'F';
        }
        resolve(grade);
    })   
}

module.exports = {
    calculateAverageMarks,calculateGrade,calculateTotalMarks
}
