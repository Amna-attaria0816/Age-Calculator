let dob = document.getElementById("dob");
let result = document.getElementById("result");
function calculateAge() {
  let birthDate = new Date(dob.value);
  let today = new Date();
let age = today.getFullYear() - birthDate.getFullYear();
let month = today.getMonth() - birthDate.getMonth();
if( month < 0 || ( month === 0 && today.getDate() < birthDate.getDate())){
    age--
}
result.textContent = 'Your age is:' + age + 'Years';
}
