const nav = document.getElementById("nav"), menu = document.getElementById("menu");
const bagian = [...document.querySelectorAll("section")], tautan = [...nav.querySelectorAll("a")];
const tutup = () => { nav.classList.remove("buka"); menu.setAttribute("aria-expanded", "false"); };
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("buka"));
tautan.forEach(a => a.onclick = () => {
  const cari = document.getElementById("cari");
  cari.value = ""; cari.oninput(); tutup();
});
document.getElementById("cari").oninput = function () {
  const kata = this.value.toLowerCase().trim();
  bagian.forEach(s => s.hidden = !s.textContent.toLowerCase().includes(kata));
  document.getElementById("kosong").hidden = bagian.some(s => !s.hidden);
};
function gulir() {
  const maks = document.documentElement.scrollHeight - innerHeight;
  document.getElementById("progres").style.width = (maks ? scrollY / maks * 100 : 0) + "%";
  const kini = bagian.filter(s => !s.hidden && s.getBoundingClientRect().top < 120).pop();
  tautan.forEach(a => a.classList.toggle("aktif", !!kini && a.hash === "#" + kini.id));
}
addEventListener("scroll", gulir); gulir();
document.getElementById("atas").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
