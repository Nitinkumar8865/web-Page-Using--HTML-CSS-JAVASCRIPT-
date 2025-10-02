const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');
menuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});
function showMessage() {
  alert("Hello! You clicked the button.");
}
document.getElementById('year').textContent = new Date().getFullYear();