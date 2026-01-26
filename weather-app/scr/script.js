const button = document.getElementById("btn");
const input = document.getElementById("cityInput");
const result = document.getElementById("result");

button.addEventListener("click", () => {
  const city = input.value.trim();

  if (!city) {
    result.textContent = "Введите название города";
    return;
  }

  result.textContent = `Погода в городе ${city}: солнечно ☀️`;
});

export function formatCity(name) {
  return name.trim().toLowerCase();
}
