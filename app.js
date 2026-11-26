let students = ["Hassan", "Rafay", "Ali", "Ayan", "Huzaifa"];

let studentsName = prompt("Enter Student Name");
let condition = false;

for (let i = 0; i < students.length; i++) {
    let confimation = students[i];

    if (studentsName === confimation) {
        condition = true;
        alert("Welcome! You are allowed");
        console.log("Access Granted");
        console.log(students[i], ", " +  "Index No = " + i);

    }

}

if (condition === false) {
    alert("You are Not Allowed");
    console.log("Access Denied");

}