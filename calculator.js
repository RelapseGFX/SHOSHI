// =======================
// Kontaktformular: interaktive Auswahl (Immobilie, Reinigungsart, Fläche, Zusatzleistungen)
// =======================
(() => {
  const section = document.querySelector("#contact");
  if (!section) return;

  const propertyButtons = [...section.querySelectorAll(".property__option")];
  const cleaningInputs = [...section.querySelectorAll('input[name="cleaningType"]')];
  const areaRange = section.querySelector("#areaRange");
  const areaValue = section.querySelector("#areaValue");
  const extraInputs = [...section.querySelectorAll(".extra__option input[type=checkbox]")];

  const hiddenProperty = section.querySelector("#calcProperty");
  const hiddenCleaning = section.querySelector("#calcCleaning");
  const hiddenArea = section.querySelector("#calcArea");
  const hiddenExtras = section.querySelector("#calcExtras");

  if (!propertyButtons.length || !areaRange) return;

  const updateAreaFill = () => {
    const min = Number(areaRange.min) || 0;
    const max = Number(areaRange.max) || 100;
    const percent = ((Number(areaRange.value) - min) / (max - min)) * 100;
    areaRange.style.setProperty("--fill", `${percent}%`);
  };

  const getSelectedProperty = () =>
    propertyButtons.find((btn) => btn.classList.contains("active")) || propertyButtons[0];

  const syncHiddenFields = () => {
    const property = getSelectedProperty();
    const cleaning = cleaningInputs.find((input) => input.checked);
    const selectedExtras = extraInputs.filter((input) => input.checked);

    hiddenProperty.value = property?.dataset.property || "";
    hiddenCleaning.value = cleaning?.value || "";
    hiddenArea.value = areaRange.value;
    hiddenExtras.value = selectedExtras.map((input) => input.value).join(", ");
  };

  propertyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      propertyButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      syncHiddenFields();
    });
  });

  cleaningInputs.forEach((input) => input.addEventListener("change", syncHiddenFields));

  areaRange.addEventListener("input", () => {
    areaValue.textContent = areaRange.value;
    updateAreaFill();
    syncHiddenFields();
  });

  extraInputs.forEach((input) => input.addEventListener("change", syncHiddenFields));

  updateAreaFill();
  syncHiddenFields();
})();
