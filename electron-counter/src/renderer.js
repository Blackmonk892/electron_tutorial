let count = 0;
const countEl = document.getElementById("count");

function render() {
  countEl.textContent = String(count);
  window.api.reportCount(count);
}

document.getElementById("inc").addEventListener("click", () => {
  count += 1;
  render();
});

document.getElementById("dec").addEventListener("click", () => {
  count -= 1;
  render();
});

render();
