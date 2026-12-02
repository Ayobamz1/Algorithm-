let userInfo = JSON.parse(localStorage.getItem("info")) || [];
const signUp = () => {
  let firstName = document.getElementById("firstName").value;
  let lastName = document.getElementById("lastName").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let errorMsg = document.getElementById("errorMsg");

  if (
    firstName.trim() == "" ||
    lastName.trim() == "" ||
    email.trim() == "" ||
    password.trim() == ""
  ) {
    errorMsg.style.display = "block";
    setTimeout(() => {
      errorMsg.style.display = "none";
    }, 4000);
  } else {
    let user = {
      firstName,
      lastName,
      email,
      password,
    };

    userInfo.push(user);
    localStorage.setItem("info", JSON.stringify(userInfo));
    // console.log(userInfo);
    displayUser();
  }
  document.getElementById("firstName").value = "";
  document.getElementById("lastName").value = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
};

const displayUser = () => {
  document.getElementById("display").innerHTML = "";

  for (let index = 0; index < userInfo.length; index++) {
    const element = userInfo[index];
    document.getElementById("display").innerHTML +=
      `<div class="card mt-4 w-50 bg-dark mx-auto border-sm">
    <div class="card-body">
    <h4 class="card-title text-white text-center my-2">${index + 1}</h4>
    <p class="card-text text-white text-center my-2">${element.firstName}</p>
    <p class="card-text text-white text-center my-2">${element.lastName}</p>
    <button onclick="deleteItem(${index})" class="btn btn-danger mx-auto d-block">Delete</button>
    </div>
    </div>`;
  }
};

const deleteItem = (i) => {
  let check = confirm("Are you sure you want to delete?");

  if (check) {
    userInfo.splice(i, 1);
    localStorage.setItem("info", JSON.stringify(userInfo));
    displayUser();
  }
};

displayUser();
