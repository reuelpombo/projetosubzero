// ==================== CONFIGURACOES RAPIDAS DA SUBZERO ====================
// AQUI COLOQUE O NUMERO DA EMPRESA >>>> (apenas dígitos com DDI e DDD, ex: "5551999990000")
const SUBZERO_WHATSAPP_NUMBER = "5551999990000";

// AQUI COLOQUE O NUMERO FORMATADO PARA EXIBIR NO BOTAO >>>>
const SUBZERO_WHATSAPP_DISPLAY = "(51) 99999-0000";

// AQUI ESCREVA A MENSAGEM PADRAO DO WHATSAPP >>>>
const SUBZERO_WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da Subzero e quero automatizar o meu negócio.";

// ==================== INICIALIZACAO E NAVEGACAO ====================
document.addEventListener("DOMContentLoaded", () => {
  const btnAutomatizar = document.getElementById("btn-vamos-automatizar");
  const secaoFinal = document.getElementById("automatizar");
  const whatsappLink = document.getElementById("whatsapp-link");
  const whatsappLabel = document.getElementById("whatsapp-label");

  // Atualiza link e texto do botão do WhatsApp com base nas constantes acima
  if (whatsappLink) {
    const mensagemCodificada = encodeURIComponent(SUBZERO_WHATSAPP_MESSAGE);
    whatsappLink.href = `https://wa.me/${SUBZERO_WHATSAPP_NUMBER}?text=${mensagemCodificada}`;
  }

  if (whatsappLabel) {
    whatsappLabel.textContent = `Falar no WhatsApp · ${SUBZERO_WHATSAPP_DISPLAY}`;
  }

  // Ao clicar em "VAMOS AUTOMATIZAR?", rola suavemente até o final da landing page e destaca o botão verde
  if (btnAutomatizar && secaoFinal) {
    btnAutomatizar.addEventListener("click", (event) => {
      event.preventDefault();
      secaoFinal.scrollIntoView({ behavior: "smooth", block: "start" });

      if (whatsappLink) {
        whatsappLink.classList.remove("btn-whatsapp--highlight");
        // Força reflow para reiniciar a animação caso clique novamente
        void whatsappLink.offsetWidth;
        whatsappLink.classList.add("btn-whatsapp--highlight");
      }
    });
  }
});