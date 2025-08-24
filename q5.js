// Q5 — Tabuada (1 a 10)
(function () {
  const $ = (sel) => document.querySelector(sel);
  const out = $("#q5-out");

  function limpar() {
    $("#q5-num").value = "";
    out.textContent = "";
  }

  function gerar() {
    const raw = $("#q5-num").value;
    if (raw === "") {
      out.innerHTML = `<span class="warn">Informe um número.</span>`;
      return;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      out.innerHTML = `<span class="err">Valor inválido.</span>`;
      return;
    }
    const linhas = [];
    for (let i = 1; i <= 10; i++) {
      linhas.push(`${n} × ${i} = ${n * i}`);
    }
    out.innerHTML = `<pre style="margin:0;white-space:pre-wrap">${linhas.join("\n")}</pre>`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#q5-gerar").addEventListener("click", gerar);
    $("#q5-limpar").addEventListener("click", limpar);
  });
})();
