const firstName = document.getElementById("first");
const sureName = document.getElementById("surename");
const day = document.getElementById("day");
const month = document.getElementById("month");
const year = document.getElementById("year");
const gender = document.getElementById("gend");
const email = document.getElementById("email");
const password = document.getElementById("password");
const submitBtn = document.getElementById("submit");

const submitHandler = () => {
  firstName.style.borderColor = "";
  sureName.style.borderColor = "";
  day.style.borderColor = "";
  month.style.borderColor = "";
  year.style.borderColor = "";
  gender.style.borderColor = "";
  email.style.borderColor = "";
  password.style.borderColor = "";

  if (
    !firstName.value.trim() ||
    !sureName.value.trim() ||
    !day.value.trim() ||
    !month.value.trim() ||
    !year.value.trim() ||
    !email.value.trim() ||
    !password.value.trim()
  ) {
    firstName.style.borderColor = "#ff0000";
    sureName.style.borderColor = "#ff0000";
    day.style.borderColor = "#ff0000";
    month.style.borderColor = "#ff0000";
    year.style.borderColor = "#ff0000";
    gender.style.borderColor = "#ff0000";
    email.style.borderColor = "#ff0000";
    password.style.borderColor = "#ff0000";

    alert("Please fill all field");

    return;
  }
  if (password.value.length < 8) {
    alert("Password above 8 character");
    return;
  }

  alert("Signup Form Submitted Successfully.");

  const userObj = {
    name: `${firstName.value} ${sureName.value}`,
    DOB: `${day.value}/${month.value}/${year.value}`,
    gender: `${gender.value}`,
    email: `${email.value}`,
    password: `${password.value}`,
  };
  console.log(userObj);
};
// submitBtn.addEventListener("click", submitHandler);
