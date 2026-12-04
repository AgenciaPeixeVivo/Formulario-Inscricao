/**
 * Checagem do período de inscrição no backend (Ato Convocatório 045/2026).
 *
 * O formulário já bloqueia fora do período no navegador (js/limite-data.js), mas
 * esse bloqueio pode ser contornado enviando direto para o Apps Script. Esta
 * checagem garante que inscrições fora do prazo não sejam gravadas.
 *
 * COMO INSTALAR (Apps Script da planilha do Ato 45: Extensões > Apps Script)
 * 1. Crie um novo arquivo de script (ex.: "periodo") e cole este conteúdo.
 * 2. Na função doPost(e) já existente, acrescente como PRIMEIRAS linhas:
 *
 *        var recusa = recusarForaDoPeriodo_();
 *        if (recusa) return recusa;
 *
 * 3. Implantar > Gerenciar implantações > editar (lápis) > Versão: "Nova versão" > Implantar.
 *    Sem uma nova versão, a URL /exec continua executando o código antigo.
 *
 * Backend de TESTES: ajuste INICIO_INSCRICOES e FIM_INSCRICOES para um período
 * que inclua as datas dos testes.
 */

// 07/12/2026 18:00 e 29/01/2027 18:00 em Brasília (UTC-3) = 21:00 UTC
// Atenção: em Date.UTC os meses começam em 0 (0 = janeiro, 11 = dezembro)
var INICIO_INSCRICOES = new Date(Date.UTC(2026, 11, 7, 21, 0, 0));
var FIM_INSCRICOES = new Date(Date.UTC(2027, 0, 29, 21, 0, 0));

/**
 * Retorna null dentro do período; fora dele, a resposta de recusa que o
 * formulário reconhece (texto "fora_do_periodo").
 */
function recusarForaDoPeriodo_() {
  var agora = new Date();
  if (agora >= INICIO_INSCRICOES && agora <= FIM_INSCRICOES) {
    return null;
  }

  console.log("Inscrição recusada fora do período: " + agora.toISOString());
  return ContentService
    .createTextOutput(JSON.stringify({ sucesso: false, erro: "fora_do_periodo" }))
    .setMimeType(ContentService.MimeType.JSON);
}
