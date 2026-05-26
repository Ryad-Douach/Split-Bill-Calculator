// Éléments du DOM
const montantInput = document.getElementById('montant');
const pourboireInput = document.getElementById('pourboire');
const couplesInput = document.getElementById('couples');
const personnesInput = document.getElementById('personnes');
const personnesSimpleInput = document.getElementById('personnesSimple');
const modeBtns = document.querySelectorAll('.mode-btn');
const couplesMode = document.getElementById('couples-mode');
const simpleMode = document.getElementById('simple-mode');
const totalPayeurs = document.getElementById('totalPayeurs');

// Éléments résultats
const totalPayer = document.getElementById('totalPayer');
const prixCouple = document.getElementById('prixCouple');
const parCouple = document.getElementById('parCouple');
const prixPersonne = document.getElementById('prixPersonne');
const parPersonne = document.getElementById('parPersonne');
const prixPersonneSimple = document.getElementById('prixPersonneSimple');
const parPersonneSimple = document.getElementById('parPersonneSimple');

// Éléments détails
const detailHT = document.getElementById('detailHT');
const detailPourboire = document.getElementById('detailPourboire');
const detailTotal = document.getElementById('detailTotal');
const detailPersonnes = document.getElementById('detailPersonnes');
const detailParPersonne = document.getElementById('detailParPersonne');

// État du mode
let mode = 'couples';

// Fonction de calcul
function calculer() {
    const montant = parseFloat(montantInput.value) || 0;
    const pourboireFixe = parseFloat(pourboireInput.value) || 0;
    
    let nbParts = 1;
    let nbComptes = 1;
    let description = '';

    if (mode === 'couples') {
        const nbCouples = parseInt(couplesInput.value) || 0;
        const nbPersonnes = parseInt(personnesInput.value) || 0;
        
        // Calcul des parts: un couple = 2 parts, une personne = 1 part
        nbParts = (nbCouples * 2) + nbPersonnes;
        nbComptes = nbCouples + nbPersonnes;
        
        const descriptions = [];
        if (nbCouples > 0) descriptions.push(`${nbCouples} couple${nbCouples > 1 ? 's' : ''} (${nbCouples * 2} parts)`);
        if (nbPersonnes > 0) descriptions.push(`${nbPersonnes} personne${nbPersonnes > 1 ? 's' : ''}`);
        description = descriptions.join(' + ') || '0 payeur';
        
        totalPayeurs.textContent = `${nbComptes} compte${nbComptes > 1 ? 's' : ''} payeur${nbComptes > 1 ? 's' : ''}: ${description}`;
    } else {
        nbParts = parseInt(personnesSimpleInput.value) || 1;
        nbComptes = nbParts;
        totalPayeurs.textContent = `${nbParts} personne${nbParts > 1 ? 's' : ''}`;
    }

    // Calculs
    const totalTTC = montant + pourboireFixe;
    const parPart = nbParts > 0 ? totalTTC / nbParts : 0;

    // Mise à jour résultats principaux
    totalPayer.textContent = `€ ${totalTTC.toFixed(2)}`;

    // Affichage selon le mode
    if (mode === 'couples') {
        const prixParCouple = parPart * 2;
        parCouple.textContent = `€ ${prixParCouple.toFixed(2)}`;
        parPersonne.textContent = `€ ${parPart.toFixed(2)}`;
        prixCouple.style.display = 'block';
        prixPersonne.style.display = 'block';
        prixPersonneSimple.style.display = 'none';
    } else {
        parPersonneSimple.textContent = `€ ${parPart.toFixed(2)}`;
        prixCouple.style.display = 'none';
        prixPersonne.style.display = 'none';
        prixPersonneSimple.style.display = 'block';
    }

    // Mise à jour détails
    if (detailHT) detailHT.textContent = `${montant.toFixed(2)} €`;
    if (detailPourboire) detailPourboire.textContent = `${pourboireFixe.toFixed(2)} €`;
    if (detailTotal) detailTotal.textContent = `${totalTTC.toFixed(2)} €`;
    if (detailPersonnes) detailPersonnes.textContent = nbParts;
    if (detailParPersonne) detailParPersonne.textContent = `${parPart.toFixed(2)} €`;
}

// Gestion des modes
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const newMode = btn.dataset.mode;
        if (newMode === mode) return;

        mode = newMode;
        
        // Mise à jour des boutons
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Affichage/masquage des modes
        if (mode === 'couples') {
            couplesMode.classList.add('active');
            simpleMode.classList.remove('active');
        } else {
            simpleMode.classList.add('active');
            couplesMode.classList.remove('active');
        }

        calculer();
    });
});

// Événements principaux
montantInput.addEventListener('input', calculer);
pourboireInput.addEventListener('input', calculer);
couplesInput.addEventListener('input', calculer);
personnesInput.addEventListener('input', calculer);
personnesSimpleInput.addEventListener('input', calculer);

// Bouton copier
document.getElementById('copyBtn').addEventListener('click', () => {
    const montant = parseFloat(montantInput.value) || 0;
    const pourboireFixe = parseFloat(pourboireInput.value) || 0;
    const totalTTC = montant + pourboireFixe;
    
    let nbParts = 1;
    let nbComptes = 1;
    let description = '';

    if (mode === 'couples') {
        const nbCouples = parseInt(couplesInput.value) || 0;
        const nbPersonnes = parseInt(personnesInput.value) || 0;
        
        nbParts = (nbCouples * 2) + nbPersonnes;
        nbComptes = nbCouples + nbPersonnes;
        
        const descriptions = [];
        if (nbCouples > 0) descriptions.push(`${nbCouples} couple${nbCouples > 1 ? 's' : ''} (${nbCouples * 2} parts)`);
        if (nbPersonnes > 0) descriptions.push(`${nbPersonnes} personne${nbPersonnes > 1 ? 's' : ''}`);
        description = descriptions.join(' + ');
    } else {
        nbParts = parseInt(personnesSimpleInput.value) || 1;
        nbComptes = nbParts;
        description = `${nbParts} personne${nbParts > 1 ? 's' : ''}`;
    }

    const parPart = nbParts > 0 ? totalTTC / nbParts : 0;

    const texte = `
Partage de Facture 💸
════════════════════
Montant HT: ${montant.toFixed(2)} €
Pourboire: ${pourboireFixe.toFixed(2)} €
Total TTC: ${totalTTC.toFixed(2)} €
Payeurs: ${description}
────────────────────
Par part: ${parPart.toFixed(2)} €
════════════════════
    `.trim();

    navigator.clipboard.writeText(texte).then(() => {
        const copyBtn = document.getElementById('copyBtn');
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅ Copié !';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    });
});

// Calcul initial
calculer();
