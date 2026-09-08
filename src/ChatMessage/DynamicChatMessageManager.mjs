import * as system  from "../../../src/_helpers.mjs";
import {DynamicChatMessage} from "./DynamicChatMessage.mjs";




export class DynamicChatMessageManager
{
    static registeredObjects = {};

    static init()
    {
        console.log('DynamicChatMessageManager initialized')
        Hooks.on("renderChatMessageHTML", async (message, html, data) => {
         
            const flags = message.getFlag(system.Consts.SYSTEMID, "dynamicMessage");
            if (!flags) return;

            console.log(flags);
            console.log(flags.type);
            console.log(flags.data);
            console.log(this.registeredObjects);

            if(!(flags.type in this.registeredObjects))
            {
                console.error('' + flags.type + ' n\'est pas enregistré dans DynamicChatMessageManager');
                return;
            }

            const cls = this.registeredObjects[flags.type];
            const obj = new cls(flags.data);
            obj.render(html, message, data);
        
            message.dynamicMessage = obj;
            message.dynamicMessage._message = message;
            
        });
    }

    static register(type, classObject) {
        if ( ! Object.getPrototypeOf(classObject) === DynamicChatMessage ) 
        {
            console.error('La classe ' + classObject.name + ' doit hériter de DynamicChatMessage');
            return;
        }
        this.registeredObjects[type] = classObject;
        console.log('Objet enregistré : ' + type);
    }

    static getRegistered (cls)
    {
        return Object.keys(this.registeredObjects).find(cle => this.registeredObjects[cle] === cls);
    }


    static async creerMessage(type, params) 
    {
        console.log(type, params);
        let titre = "Titre par défaut";
        let valeurInitiale = 0;

        // Créer le document ChatMessage
        return ChatMessage.create({
            content: "",
            user: game.user.id,
            flags: {
                // On stocke l'état dans les flags pour qu'il persiste à la reconnexion
                [system.Consts.SYSTEMID]: {
                    dynamicMessage: {
                        type: type,
                        data: {
                            titre: titre,
                            valeur: valeurInitiale
                        },
                    }
                }
            }
        });
    }
/*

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

    }*/
}