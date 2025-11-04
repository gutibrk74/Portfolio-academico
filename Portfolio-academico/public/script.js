// A lista de projetos foi movida para o backend (app.js)

// Container dos projetos
const container = document.getElementById("projects-container");

// Animação suave na entrada dos cards que foram renderizados pelo EJS
const animateProjectCards = () => {
  const cards = container.querySelectorAll(".card");
  
  cards.forEach((card, index) => {
    // Aplica o estilo inicial para a animação
    card.style.opacity = 0;
    card.style.transition = "opacity 0.6s ease";
    
    // Aplica a animação com atraso
    setTimeout(() => (card.style.opacity = 1), index * 200);
  });
};

// Executa a animação quando o documento estiver pronto
document.addEventListener("DOMContentLoaded", animateProjectCards);