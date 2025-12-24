window.onload = () => {
  document.getElementById("loader").style.display = "none";
};

document.getElementById("menu-btn").onclick = () => {
  const menu = document.getElementById("menu");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
};
