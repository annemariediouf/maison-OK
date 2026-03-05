// ── Boutons Réserver ──
document.querySelectorAll('.btn-reserve').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const tranche = e.target.closest('.age-card').querySelector('.age-range').textContent;
    ouvrirModalReservation(tranche);
  });
});

function ouvrirModalReservation(tranche) {
  // TODO: formulaire de réservation avec créneaux
  alert(`Réservation pour ${tranche} — formulaire à venir`);
}