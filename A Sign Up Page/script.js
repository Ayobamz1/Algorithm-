// Array of Objects

// let student = [
//   {
//     name: "Ayobamz",
//     age: 20,
//     department: "Medicine"
//   },

//   {
//     name: "Pella",
//     age: 18,
//     department: "Computer Sceince"
//   },

//   {
//     name: "Martins",
//     age: 16,
//     department: "Engineering"
//   },
// ];

// console.log(student[1].department);

// Objects Inside Objects (nested objects)

// let student = {
//   name: "Ayobamz",
//   age: 17,

//   address: {
//     city: "Ibadan",
//     state: "Oyo",
//     country: "Nigeria",
//   },
// };

// console.log(student.address.country);


// Objects and Functions ----- Methods

// let student = {
//     name: 'Ayobamz',

//     introduce: function() {
//         console.log('My name nah tech');
//     }
// }

// student.introduce()

let student = {
    name: 'Ayobamz',

    introduce: function() {
        console.log("My name is " + this.name);
    }
}

student.introduce()