let studentName = "Poramate Leelawanawan";
let studentAge = 21;
let isGraduated = false;
let scores = [85, 90, 78];
let student = { id: "67148270", name: "Poramate Leelawanawan", grade: "A" };
console.log("Name:", studentName, "Type:", typeof studentName);
console.log("Age:", studentAge, "Type:", typeof studentAge);
document.getElementById("output").innerHTML = `
    Name: ${studentName}<br>
    Age: ${studentAge}<br>
    Average Grade: ${(scores.reduce((a,b)=>a+b,0)/scores.length).toFixed(2)}
`;