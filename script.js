const toggle = document.getElementById("langToggle");
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
let english = false;
if (toggle) {
  toggle.addEventListener("click", () => {
    english = !english;
    document.body.classList.toggle("en", english);
    document.documentElement.lang = english ? "en" : "ar";
    document.documentElement.dir = english ? "ltr" : "rtl";
    document.querySelectorAll("[data-ar][data-en]").forEach(el => {
      el.textContent = english ? el.dataset.en : el.dataset.ar;
    });
    const detailList = document.querySelector(".detail-list");
    if (detailList) {
      const items = JSON.parse(english ? detailList.dataset.listEn : detailList.dataset.listAr);
      detailList.replaceChildren(...items.map(item => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      }));
    }
    toggle.textContent = english ? "AR / EN" : "EN / AR";
  });
}
