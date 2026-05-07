const nameInput = document.getElementById("nameInput");
const displayName = document.getElementById("displayName");

nameInput.addEventListener("input", function () {
  displayName.textContent = nameInput.value;
});