// ambiente.js - identifica se o formulário está rodando em ambiente de teste

// Testes: arquivo aberto direto, localhost e o deploy de testes no Netlify.
// Em teste, o bloqueio por data é ignorado e a inscrição não é enviada ao backend.
const AMBIENTE_TESTE =
  location.protocol === "file:" ||
  ["localhost", "127.0.0.1"].includes(location.hostname) ||
  location.hostname.endsWith(".netlify.app");

// Em teste, ?backend=<URL /exec de um Apps Script> liga o envio real para esse
// backend de testes. Fora do ambiente de teste o parâmetro é ignorado.
// A escolha fica guardada na aba (sessionStorage) para sobreviver aos links
// "Voltar ao Início", que abrem o formulário sem o parâmetro.
const backendDaUrl = AMBIENTE_TESTE
  ? new URLSearchParams(location.search).get("backend")
  : null;
let backendGuardado = null;
try {
  if (backendDaUrl) {
    sessionStorage.setItem("backendTeste", backendDaUrl);
  } else if (AMBIENTE_TESTE) {
    backendGuardado = sessionStorage.getItem("backendTeste");
  }
} catch (e) {
  // Armazenamento bloqueado: vale só o parâmetro da URL
}
const parametroBackend = backendDaUrl || backendGuardado;
const BACKEND_TESTE =
  AMBIENTE_TESTE &&
  parametroBackend &&
  parametroBackend.startsWith("https://script.google.com/macros/s/")
    ? parametroBackend
    : null;

// Envio simulado: ambiente de teste sem backend de testes informado
const ENVIO_SIMULADO = AMBIENTE_TESTE && !BACKEND_TESTE;

if (AMBIENTE_TESTE) {
  document.addEventListener("DOMContentLoaded", () => {
    const faixa = document.createElement("div");
    faixa.id = "faixa-ambiente-teste";
    faixa.style.cssText =
      "background:#fff3cd;border:2px solid #ffc107;color:#856404;border-radius:12px;padding:12px 20px;margin:0 auto 20px;max-width:800px;text-align:center;font-weight:bold;";
    faixa.textContent = BACKEND_TESTE
      ? "AMBIENTE DE TESTE — as inscrições são enviadas para o BACKEND DE TESTES"
      : "AMBIENTE DE TESTE — as inscrições não são enviadas para a planilha";
    document.body.prepend(faixa);
  });
}
