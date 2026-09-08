import * as system  from "../../../src/_helpers.mjs";
import { DynamicChatMessageManager } from "./DynamicChatMessageManager.mjs";




export class DynamicChatMessage
{
    static TEMPLATE = null;
    static ACTIONS = {};
    
    _data = {};
    
    constructor(args){
        console.log(foundry.utils.deepClone(args));
        this._data = args;
        console.log(args);
    }

    static async creerMessage(params, speaker) 
    {
        console.log(foundry.utils.deepClone(params))
        return ChatMessage.create({
            content: "",
            speaker: speaker,
            flags: {
                // On stocke l'état dans les flags pour qu'il persiste à la reconnexion
                [system.Consts.SYSTEMID]: {
                    dynamicMessage: {
                        type: DynamicChatMessageManager.getRegistered(this),
                        data: params,
                    }
                }
            }
        });
    }

    async update(data)
    {
        console.log(data);
        this._message.setFlag(system.Consts.SYSTEMID,"dynamicMessage.data", data);
    }

    async render(html, message, data)
    {
        html.querySelector('.message-content').innerHTML = await foundry.applications.handlebars.renderTemplate(this.constructor.TEMPLATE, await this.getContext(html, message, data));

        html.querySelectorAll('[data-action]').forEach(bouton => {
            if(bouton.dataset.action in this.constructor.ACTIONS)
            {
                bouton.addEventListener('click',async (event) => {
                    console.log(event.target, event.target.dataset.action, this.constructor.ACTIONS, this.constructor.ACTIONS[event.target.dataset.action]);
                    
                    const action = this.constructor.ACTIONS[event.target.dataset.action].bind(this);
                    action(event, message);

                    if(this._data !== message.getFlag(system.Consts.SYSTEMID,"dynamicMessage.data"))
                    {
                        message.setFlag(system.Consts.SYSTEMID,"dynamicMessage.data", this._data);
                    }
                    
                    console.log(this._data);
                });
            }
        });

        this.onRender(html, message, data);
    }

    async getContext(html, message, data) { return {}; }
    async onRender(html, message, data) {}
}