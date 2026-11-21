import { SystemConsts } from "../../../src/SystemConsts.mjs";


export function registerFunctions() {

    Handlebars.registerHelper('SYSTEMID', () => SystemConsts.SYSTEMID);
    Handlebars.registerHelper('SYSTEMTEMPLATE', () => SystemConsts.TEMPLATES_PATH);

    Handlebars.registerHelper('localizeSystem', function(key, options) {
        return game.i18n.format(SystemConsts.SYSTEMID + "." + key, options.hash);
    });
    
    Handlebars.registerHelper('getTemplate', function(subPath) {
        return game.i18n.localize(SystemConsts.TEMPLATES_PATH + "/" + subPath);
    });
    
    Handlebars.registerHelper('getAssets', function(subPath) {
        return game.i18n.localize(SystemConsts.ASSETS_PATH + "/" + subPath);
    });

    Handlebars.registerHelper('times', function(n, block) {
        var accum = '';
        for(var i = 0; i < n; ++i)
            accum += block.fn({...this, index: i, index1: (i+1)});
        return accum;
    });

    Handlebars.registerHelper('ifIn', function(elem, list, options) {
        console.log(elem, list)
        if(list.indexOf(elem) > -1) {
            return options.fn(this);
        }
        return options.inverse(this);
    });

    Handlebars.registerHelper('array', function() {
        return Array.prototype.slice.call(arguments, 0, -1);
    });
    

    Handlebars.registerHelper('malus', function(val) {
        return (val > 0 ? "-" : "+") + " " + val;
    });


    Handlebars.registerHelper('fieldOrInput', function(name, options) {
        if(typeof name == "object") {
            name = name.string;
        }

        const value = options.hash.value ?? (foundry.utils.getProperty(options.data.root,name)??"") ;
        
        if(options.data.root.isVerrou) {
            return new Handlebars.SafeString('<span class="field-value">' + value + '</span>');
        } else { 
            if(options.hasOwnProperty("fn"))
            {
                return options.fn();  
            }
            
            return  new Handlebars.SafeString('<input type="' + (options.hash.type??"text") + '" name="' + name + '" value="' + value + '" class="'+(options.hash.class??"")+'" placeholder="'+(options.hash.placeholder??"")+'"/>');
        }    
    });

    Handlebars.registerHelper('ternary', function(condition, trueValue, falseValue) {
        if (condition) {
            return trueValue;
        } else {
            return falseValue;
        }
    });

    Handlebars.registerHelper("array", function(...args) {
        args.pop();
        return args;
    });

    Handlebars.registerHelper("callMethod", function(obj, methodName, ...args) {
        if (obj && typeof obj[methodName] === "function") {
            return obj[methodName](...args);
        }
        return "";
    });
}