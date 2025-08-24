// Q2 — Idade que completará em 2024
(function () {
  const $ = (sel) => document.querySelector(sel);
  const out = $("#q2-out");

  function limpar() {
    $("#q2-ano").value = "";
    out.textContent = "";
  }

  function calcular() {
    const ano = Number($("#q2-ano").value);
    if (!Number.isInteger(ano) || ano < 1900 || ano > 2024) {
      out.innerHTML = `<span class="warn">Informe um ano de nascimento válido (1900–2024).</span>`;
      return;
    }
    const idade2024 = 2024 - ano;
    out.innerHTML = `Quem nasceu em <strong>${ano}</strong> irá completar <strong>${idade2024} anos</strong> em 2024.`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#q2-calcular").addEventListener("click", calcular);
    $("#q2-limpar").addEventListener("click", limpar);
  });
})();
