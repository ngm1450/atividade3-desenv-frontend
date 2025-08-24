// Q1 — Média do Aluno
(function () {
  const $ = (sel) => document.querySelector(sel);
  const out = $("#q1-out");

  function limpar() {
    $("#q1-nome").value = "";
    $("#q1-disc").value = "";
    $("#q1-n1").value = "";
    $("#q1-n2").value = "";
    out.textContent = "";
  }

  function calcular() {
    const nome = $("#q1-nome").value.trim();
    const disc = $("#q1-disc").value.trim();
    const n1 = Number($("#q1-n1").value.replace(",", "."));
    const n2 = Number($("#q1-n2").value.replace(",", "."));

    if (!nome || !disc || Number.isNaN(n1) || Number.isNaN(n2)) {
      out.innerHTML = `<span class="err">Preencha todos os campos com valores válidos.</span>`;
      return;
    }
    if (n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10) {
      out.innerHTML = `<span class="warn">As notas devem estar entre 0 e 10.</span>`;
      return;
    }

    const media = (n1 + n2) / 2;
    out.innerHTML = `
      <div><strong>Aluno:</strong> ${nome}</div>
      <div><strong>Disciplina:</strong> ${disc}</div>
      <div><strong>Nota 1:</strong> ${n1.toFixed(2)}</div>
      <div><strong>Nota 2:</strong> ${n2.toFixed(2)}</div>
      <div><strong>Média:</strong> <span class="${media >= 6 ? "ok" : "err"}">${media.toFixed(2)}</span></div>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#q1-calcular").addEventListener("click", calcular);
    $("#q1-limpar").addEventListener("click", limpar);
  });
})();
