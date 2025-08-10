// Global variables
const userNameDisplay = document.getElementById("userName");
const nameInput = document.getElementById("nameInput");
const loginBtn = document.getElementById("loginBtn");
const themeToggleButton = document.querySelector("#theme-toggle-container");

let userName = "Guest";
let currentTheme = "light"; // Default theme

// Theme functions
function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
  currentTheme = theme;
}

function toggleTheme() {
  const newTheme = currentTheme === "light" ? "dark" : "light";
  applyTheme(newTheme);
  console.log(`Theme switched to: ${newTheme}`);
}

// Login/Logout functions
function handleLogin() {
  const inputName = nameInput.value.trim();
  if (inputName) {
    userName = inputName;

    // Load user's saved theme preference (default to light)
    const savedTheme = localStorage.getItem(`theme_${userName}`) || "light";
    applyTheme(savedTheme);

    // Update UI
    userNameDisplay.textContent = userName;
    loginBtn.textContent = "Logout";
    nameInput.value = "";

    console.log(`${userName} logged in with ${savedTheme} theme`);
  }
}

function handleLogout() {
  // Save current theme preference for this user
  localStorage.setItem(`theme_${userName}`, currentTheme);
  console.log(`Saved ${currentTheme} theme for ${userName}`);

  // Reset to guest mode
  userName = "Guest";
  userNameDisplay.textContent = "Guest";
  loginBtn.textContent = "Login";

  // Reset to default light theme
  applyTheme("light");
}

// Event listeners
themeToggleButton.addEventListener("click", toggleTheme);

loginBtn.addEventListener("click", () => {
  if (userName === "Guest") {
    handleLogin();
  } else {
    handleLogout();
  }
});

// Initialize page
userNameDisplay.textContent = userName;
applyTheme("light"); // Start with light theme
