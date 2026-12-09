const students = [
  {
    firstName: "Lola",
    lastName: "Ade",
    email: "adeola@gmail.com",
    age: 32,
    salary: 500000,
  },
  {
    firstName: "Bola",
    lastName: "Segun",
    email: "segunbola@gmail.com",
    age: 30,
    salary: 600000,
  },
  {
    firstName: "Bolu",
    lastName: "Sharp",
    email: "bolu@gmail.com",
    age: 33,
    salary: 450000,
  },
  {
    firstName: "Chika",
    lastName: "Okafor",
    email: "chika.okafor@example.com",
    age: 28,
    salary: 520000,
  },
  {
    firstName: "Tunde",
    lastName: "Bakare",
    email: "tunde.bakare@example.com",
    age: 36,
    salary: 680000,
  },
  {
    firstName: "Amara",
    lastName: "Eze",
    email: "amara.eze@example.com",
    age: 27,
    salary: 470000,
  },
  {
    firstName: "David",
    lastName: "Mensah",
    email: "david.mensah@example.com",
    age: 31,
    salary: 550000,
  },
  {
    firstName: "Zainab",
    lastName: "Yusuf",
    email: "zainab.yusuf@example.com",
    age: 29,
    salary: 610000,
  },
  {
    firstName: "Emeka",
    lastName: "Nwosu",
    email: "emeka.nwosu@example.com",
    age: 34,
    salary: 730000,
  },
  {
    firstName: "Kemi",
    lastName: "Adebayo",
    email: "kemi.adebayo@example.com",
    age: 26,
    salary: 490000,
  },
];

// const displayStudent = () => {
//   for (let i = 0; i < students.length; i++) {
//     display.innerHTML +=
//     `<tr>
//         <td scope="row">${i}</td>
//         <td>${students[i].firstName}</td>
//         <td>${students[i].lastName}</td>
//         <td>${students[i].email}</td>
//         <td>${students[i].age}</td>
//         <td>${students[i].salary}</td>
//     </tr>`;
//   }
// };

// const displayStudent = (data) => {
//   display.innerHTML = "";

//   (data.length > 0 ? data : students).map((items, i) => {
//     display.innerHTML += `<tr>
//             <td scope="row">${i}</td>
//             <td>${items.firstName}</td>
//             <td>${items.lastName}</td>
//             <td>${items.email}</td>
//             <td>${items.age}</td>
//             <td>${items.salary}</td>
//         </tr>`;
//   });
// };

const displayStudent = (data) => {
  display.innerHTML = "";

  if (data.length === 0) {
    display.innerHTML = `<tr><td colspan="6" class="text-center">No matching students found</td></tr>`;
    return;
  }
  data.map((items, i) => {
    display.innerHTML += `<tr>
            <td scope="row">${i + 1}</td>
            <td>${items.firstName}</td>
            <td>${items.lastName}</td>
            <td>${items.email}</td>
            <td>${items.age}</td>
            <td>${items.salary}</td>
        </tr>`;
  });
};
displayStudent(students);

// const filterStudent = () => {
//     const lessThanOthers = students.filter((stuffs, i) => {
//         return stuffs.salary <= 500000
//     })
//     console.log(lessThanOthers);
// };

const filterStudent = () => {
  const query = filterBar.value;

  if (!query) {
    displayStudent(students)
    return;
  }

  const filtered = students.filter((stuffs) => {
    return (String(stuffs.salary).includes(query) || String(stuffs.age).includes(query)
  );
  });

  displayStudent(filtered);
};

const searchStudent = () => {
  const studentName = searchBar.value.toLowerCase();

  const names = students.filter((stuffs) => {
    return (
      stuffs.firstName.toLowerCase().includes(studentName) ||
      stuffs.lastName.toLowerCase().includes(studentName)
    );
  });
  displayStudent(names);
};

// filterStudent();

const SumSalary = () => {
  const totalSalary = students.reduce(
    (accumulate, stuff) => stuff.salary + accumulate,
    0,
  );

  console.log(totalSalary);
  tSalary.innerHTML = totalSalary;
};

SumSalary();

// const sortData = () => {
//   const dummy = ["jaye", 'ojo', 'shola', 'ade']
//   const dummy2 = [1, 4, 19, 10, 4 ,2, 6, 9, 30]
//   const sorted = dummy.sort()
//   const sortNum = dummy2.sort((d, x) => d - x)
//   console.log(sorted, sortNum);
// }

// sortData();
