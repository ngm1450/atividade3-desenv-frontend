// Q3 — Fatorial
(function () {
  const $ = (sel) => document.querySelector(sel);
  const out = $("#q3-out");

  function limpar() {
    $("#q3-num").value = "";
    out.textContent = "";
  }

  function fatorial(n) {
    // Usa BigInt para números grandes, com validação básica
    let r = 1n;
    for (let i = 2n; i <= BigInt(n); i++) r *= i;
    return r;
  }

  function calcular() {
    const nRaw = $("#q3-num").value;
    if (nRaw === "") {
      out.innerHTML = `<span class="warn">Informe um número inteiro ≥ 0.</span>`;
      return;
    }
    const n = Number(nRaw);
    if (!Number.isInteger(n) || n < 0) {
      out.innerHTML = `<span class="err">Valor inválido. Use inteiro ≥ 0.</span>`;
      return;
    }
    if (n > 2000) {
      out.innerHTML = `<span class="warn">Número muito grande (limite prático: 2000) para evitar travamentos.</span>`;
      return;
    }

    const result = fatorial(n);
    out.innerHTML = `<strong>${n}!</strong> = <code>${result.toString()}</code>`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#q3-calcular").addEventListener("click", calcular);
    $("#q3-limpar").addEventListener("click", limpar);
  });
})();
