const profileForm = document.getElementById("profileForm");
const resetButton = document.getElementById("resetButton");
const formMessage = document.getElementById("formMessage");
const profileCard = document.getElementById("profileCard");

const preview = {
  avatar: document.getElementById("avatar"),
  name: document.getElementById("preview-title"),
  role: document.getElementById("cardRole"),
  bio: document.getElementById("cardBio"),
  age: document.getElementById("cardAge"),
  location: document.getElementById("cardLocation"),
};

function createProfile() {
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value;
  const location = document.getElementById("location").value.trim();
  const role = document.getElementById("role").value.trim();
  const bio = document.getElementById("bio").value.trim();
  const firstLetter = name.charAt(0).toUpperCase();

  preview.avatar.textContent = firstLetter;
  preview.name.textContent = name;
  preview.role.textContent = `${role} based in ${location}`;
  preview.bio.textContent = `"${bio}"`;
  preview.age.textContent = `Age ${age}`;
  preview.location.textContent = location;
  formMessage.textContent = `Profile generated for ${name}.`;
  profileCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function resetProfile() {
  profileForm.reset();
  preview.avatar.textContent = "?";
  preview.name.textContent = "A profile is waiting";
  preview.role.textContent = "Fill in the form to introduce yourself.";
  preview.bio.textContent = "Your one-line introduction will appear here.";
  preview.age.textContent = "Age --";
  preview.location.textContent = "Location --";
  formMessage.textContent = "";
}

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  createProfile();
});

resetButton.addEventListener("click", resetProfile);
