// ── Bouton Commander ──
const btnCommander = document.querySelector('.btn-commander');

if (btnCommander) {
  btnCommander.addEventListener('click', () => {
    // Ouvrir modal de commande
    ouvrirModalCommande();
  });
}

function ouvrirModalCommande() {
  // TODO: intégrer PayDunya / Wave / Orange Money
  // Documentation PayDunya : https://paydunya.com/developers
  alert('Formulaire de commande — intégration PayDunya à venir');
}