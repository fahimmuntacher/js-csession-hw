const comapanyName = "AlphaCore"; 
let firstNameCh = "";
let employee = {
    firstName : "Jn", 
    lastName : "Efraime",
    employeeId: 250,
    departmentCode : "HR",    
}
if(employee.lastName.length <= 3){
    firstNameCh = employee.firstName;
}
else{
    firstNameCh = employee.firstName.slice(0, 3);
}

let lastNameCh = employee.lastName.slice(0, 3);
let userName = lastNameCh.concat(employee.employeeId, "@alphacorp.com");
let password = firstNameCh.concat("#", employee.departmentCode);
console.log("Your username: ", userName.toLowerCase());
console.log("You Password: ", password.toLowerCase());