// // Array of Objects

// // let student = [
// //   {
// //     name: "Ayobamz",
// //     age: 20,
// //     department: "Medicine"
// //   },

// //   {
// //     name: "Pella",
// //     age: 18,
// //     department: "Computer Sceince"
// //   },

// //   {
// //     name: "Martins",
// //     age: 16,
// //     department: "Engineering"
// //   },
// // ];

// // console.log(student[1].department);

// // Objects Inside Objects (nested objects)

// // let student = {
// //   name: "Ayobamz",
// //   age: 17,

// //   address: {
// //     city: "Ibadan",
// //     state: "Oyo",
// //     country: "Nigeria",
// //   },
// // };

// // console.log(student.address.country);

// // Objects and Functions ----- Methods

// // let student = {
// //     name: 'Ayobamz',

// //     introduce: function() {
// //         console.log('My name nah tech');
// //     }
// // }

// // student.introduce()

// // let student = {
// //   name: "Ayobamz",

// //   introduce: function () {
// //     console.log("My name is " + this.name);
// //   },
// // };

// // student.introduce();

// // alert("Get started")

// let userInfo = [];

// const signUp = () => {
//   let firstName = document.getElementById("first-name").value;
//   let lastName = document.getElementById("last-name").value;
//   let email = document.getElementById("email").value;
// //   let phone = document.getElementById("phone").value;
// //   let age = document.getElementById("age").value;
//   let password = document.getElementById("password").value;
// //   let confirmPassword = document.getElementById("confirm-password").value;
//   let alert = document.getElementById("errorMsg");

//   if (
//     firstName.trim() == "" ||
//     lastName.trim() == "" ||
//     email.trim() == "" ||
//     // phone.trim() == "" ||
//     // age.trim() == "" ||
//     password.trim() == "" ||
//     // confirmPassword.trim() == ""
//   ) {
//     alert.style.display = "block";
//     setTimeout(() => {
//       alert.style.display = "none";
//     }, 3000);
//   } else {
//     let user = {
//         firstName,
//         lastName,
//         email,
//         // phone,
//         // age,
//         password,
//         // confirmPassword
//     }
//     userInfo.push(user);
//     console.log(userInfo);
// }

// };

// //   if (
// //     !firstName.trim() ||
// //     !lastName.trim() ||
// //     !email.trim() ||
// //     !phone.trim()||
// //     !age.trim() ||
// //     !password.trim() ||
// //     !confirmPassword.trim()
// //   ) {
// //     alert("Inputs are required");
// //   }

// Array of registered users
let userInfo = [];

// Get the registration form
let registrationForm = document.getElementById("registration-form");

// Get the error message
let errorMsg = document.getElementById("errorMsg");

// Listen for form submission
registrationForm.addEventListener("submit", function (event) {
  // Prevent the page from refreshing
  event.preventDefault();

  // Collect user information

  let firstName = document.getElementById("first-name").value.trim();

  let lastName = document.getElementById("last-name").value.trim();

  let email = document.getElementById("email").value.trim();

  let department = document.getElementById("department").value;

  let password = document.getElementById("password").value;

  // Validate the inputs

  if (
    firstName === "" ||
    lastName === "" ||
    email === "" ||
    department === "" ||
    password.trim() === ""
  ) {
    errorMsg.hidden = false;

    return;
  }

  // Create the user object

  let user = {
    firstName: firstName,

    lastName: lastName,

    email: email,

    department: department,
  };

  // Add the object to the array

  userInfo.push(user);

  // Display the array in the console

  console.log(userInfo);

  // Hide the error message

  errorMsg.hidden = true;

  // Reset the form

  registrationForm.reset();
});
