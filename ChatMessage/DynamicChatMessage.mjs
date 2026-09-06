import * as system  from "../../_helpers.mjs";




export class DynamicChatMessage {
    
    /**
     * 1. Crée et publie le message dans le chat
     */
    static async creerMessage(titre, valeurInitiale = 0) {

        // Créer le document ChatMessage
        return ChatMessage.create({
            content: "",
            user: game.user.id,
            flags: {
                // On stocke l'état dans les flags pour qu'il persiste à la reconnexion
                [system.Consts.SYSTEMID]: {
                    dynamicMessage: {
                        data: {
                            titre: titre,
                            valeur: valeurInitiale
                        },
                    }
                }
            }
        });

}

    /**
     * 2. Attache les écouteurs d'événements (appelé par le Hook)
     */
    static async activerEcouteurs(message, html, data) {
        // Vérifier si ce message nous appartient
        const flags = message.getFlag(system.Consts.SYSTEMID, "dynamicMessage");
        if (!flags) return;

        console.log(flags.data);
        html.innerHTML = await foundry.applications.handlebars.renderTemplate(system.Consts.TEMPLATES_PATH + "/chat-dynamique.hbs", flags.data);
console.log(html)
        // Écouter tous les boutons ayant un data-action
        html.querySelectorAll('button[data-action]').forEach(bouton => {
            console.log(bouton);
            bouton.addEventListener('click', (event) => this._surClicBouton(event, message));
        });
        
    }

    /**
     * 3. Gère l'action du clic et met à jour le message
     */
    static async _surClicBouton(event, message) {
        event.preventDefault();
        console.log("coucou");
        // Sécurité : vérifier qui a le droit de cliquer (ex: seulement le GM ou le propriétaire)
        if (!game.user.isGM) {
            return ui.notifications.warn("Seul le MJ peut interagir avec ce message.");
        }

        const action = event.currentTarget.dataset.action;
        let valeurActuelle = message.getFlag(system.Consts.SYSTEMID, "dynamicMessage.data.valeur") || 0;

        // Logique selon le bouton cliqué
        switch (action) {
            case "augmenter":
                valeurActuelle++;
                break;
            case "diminuer":
                valeurActuelle--;
                break;
        }

        // Mettre à jour les données (Flags)
        await message.setFlag(system.Consts.SYSTEMID,"dynamicMessage.data.valeur", valeurActuelle);

    }
}