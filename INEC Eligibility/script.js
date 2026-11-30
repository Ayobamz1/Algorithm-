function check() {
  let birthYear = document.getElementById("input").value;
  let displayArea = document.getElementById("display");

  if (birthYear === "") {
    alert("Input should not be empty");
    return;
  }

  let currentYear = new Date().getFullYear();
  // console.log(currentDate);

  let age = currentYear - Number(birthYear);

  if (age >= 18) {
    displayArea.innerHTML = `<p>You can vote</p>`;
  } else if (age < 18) {
    displayArea.innerHTML = `<p>You are not eligible to vote, you still have ${18 - age} years to vote</p>`;
  }
}
