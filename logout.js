let showUser=document.getElementById("user");
let user = localStorage.getItem("username");
let copyrightName=document.getElementById("copyrightName");
showUser.innerHTML=user;
copyrightName.innerHTML=user;

document.getElementById("logoutBtn").addEventListener("click", function () {
  let userChoice = confirm("Are you sure want to logout ?");
  if (userChoice) {
    localStorage.clear();
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  }
});
