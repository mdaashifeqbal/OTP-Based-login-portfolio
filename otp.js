const input = document.querySelector(".input");
const button = document.querySelector(".button");
const verify = document.getElementById("verify");
const getUser = document.querySelector(".username");
let userName = "";
let otp = "invalidNumber";
const clearValue = "";
function generateOTP() {
  otp = Math.floor(Math.random() * 10 * 1000);
  alert("your OTP is: " + otp);
}

button.addEventListener("click", () => {
  generateOTP();
});

verify.addEventListener("click", () => {
  let inputValue = input.value;
  if (inputValue == otp) {
    userName = getUser.value;
    localStorage.setItem("username", userName);
    alert("Login successfull ! Click OK to continue");
    input.value = clearValue;
    button.innerHTML = "Send OTP";
    setTimeout(() => {
      window.open("home.html", "_self");
    }, 1000);
  } else if (input.value <= 0 || isNaN(input.value)) {
    alert("please enter valid number");
    input.value = clearValue;
  } else {
    alert("invalid otp try again please");
    input.value = clearValue;
    button.innerHTML = "Resend OTP";
  }
});
