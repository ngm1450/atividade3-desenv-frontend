// Q4 — Par ou Ímpar
(function () {
  const $ = (sel) => document.querySelector(sel);
  const out = $("#q4-out");

  function limpar() {
    $("#q4-num").value = "";
    out.textContent = "";
  }

  function verificar() {
    const raw = $("#q4-num").value;
    if (raw === "") {
      out.innerHTML = `<span class="warn">Informe um número.</span>`;
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      out.innerHTML = `<span class="err">Valor inválido.</span>`;
      return;
    }
    const tipo = Math.abs(n % 2) === 1 ? "ímpar" : "par";
    out.innerHTML = `O número <strong>${n}</strong> que foi digitado é <strong>${tipo}</strong>!`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#q4-verificar").addEventListener("click", verificar);
    $("#q4-limpar").addEventListener("click", limpar);
  });
})();
