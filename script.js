const form = document.getElementById("contactForm");
const result = document.getElementById("msgResult");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (name === "" || email === "") {
    result.style.color = "red";
    result.textContent = "يرجى ملء جميع الحقول المطلوبة.";
    return;
  }

  result.style.color = "green";
  result.textContent = "شكراً لك يا " + name + "، تم استلام رسالتك بنجاح!";
  form.reset();
});