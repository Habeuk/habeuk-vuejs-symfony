const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Form-TbiATRUh.js","assets/runtime-core.esm-bundler-BMC9nYng.js","assets/times-D_qlLqPQ.js","assets/basecomponent-Fn6DjC9O.js","assets/baseicon-NG106sJq.js","assets/portal-DGh7HcXK.js","assets/index-DLpCgvj7.js","assets/rolldown-runtime-XKyaHtl9.js","assets/index-DcFVJ0OL.css","assets/inputtext-DHbQuCSv.js","assets/checkbox-BJrhe0gQ.js","assets/password-gG_Dc-pD.js","assets/inputnumber-BKWVAFKh.js","assets/inputicon-D8q34kJb.js","assets/chip-DFmHlFf8.js","assets/forms-Du48CJcZ.js","assets/useEntity-06yPitPH.js"])))=>i.map(i=>d[i]);
import{At as e,E as t,F as n,I as r,J as i,L as a,M as o,R as s,_ as c,c as l,dt as u,g as d,h as f,it as p,k as m,l as h,q as g,s as _,u as v}from"./runtime-core.esm-bundler-BMC9nYng.js";import{a as y,n as b,t as x,u as S}from"./times-D_qlLqPQ.js";import{r as C,t as w}from"./basecomponent-Fn6DjC9O.js";import{n as T}from"./baseicon-NG106sJq.js";import{U as E,d as D,x as O}from"./index-DLpCgvj7.js";import{t as k}from"./useEntity-06yPitPH.js";import{t as A}from"./progressspinner-Vm_LdAjv.js";var j=C.extend({name:`message`,style:`
    .p-message {
        display: grid;
        grid-template-rows: 1fr;
        border-radius: dt('message.border.radius');
        outline-width: dt('message.border.width');
        outline-style: solid;
    }

    .p-message-content-wrapper {
        min-height: 0;
    }

    .p-message-content {
        display: flex;
        align-items: center;
        padding: dt('message.content.padding');
        gap: dt('message.content.gap');
    }

    .p-message-icon {
        flex-shrink: 0;
    }

    .p-message-close-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-inline-start: auto;
        overflow: hidden;
        position: relative;
        width: dt('message.close.button.width');
        height: dt('message.close.button.height');
        border-radius: dt('message.close.button.border.radius');
        background: transparent;
        transition:
            background dt('message.transition.duration'),
            color dt('message.transition.duration'),
            outline-color dt('message.transition.duration'),
            box-shadow dt('message.transition.duration'),
            opacity 0.3s;
        outline-color: transparent;
        color: inherit;
        padding: 0;
        border: none;
        cursor: pointer;
        user-select: none;
    }

    .p-message-close-icon {
        font-size: dt('message.close.icon.size');
        width: dt('message.close.icon.size');
        height: dt('message.close.icon.size');
    }

    .p-message-close-button:focus-visible {
        outline-width: dt('message.close.button.focus.ring.width');
        outline-style: dt('message.close.button.focus.ring.style');
        outline-offset: dt('message.close.button.focus.ring.offset');
    }

    .p-message-info {
        background: dt('message.info.background');
        outline-color: dt('message.info.border.color');
        color: dt('message.info.color');
        box-shadow: dt('message.info.shadow');
    }

    .p-message-info .p-message-close-button:focus-visible {
        outline-color: dt('message.info.close.button.focus.ring.color');
        box-shadow: dt('message.info.close.button.focus.ring.shadow');
    }

    .p-message-info .p-message-close-button:hover {
        background: dt('message.info.close.button.hover.background');
    }

    .p-message-info.p-message-outlined {
        color: dt('message.info.outlined.color');
        outline-color: dt('message.info.outlined.border.color');
    }

    .p-message-info.p-message-simple {
        color: dt('message.info.simple.color');
    }

    .p-message-success {
        background: dt('message.success.background');
        outline-color: dt('message.success.border.color');
        color: dt('message.success.color');
        box-shadow: dt('message.success.shadow');
    }

    .p-message-success .p-message-close-button:focus-visible {
        outline-color: dt('message.success.close.button.focus.ring.color');
        box-shadow: dt('message.success.close.button.focus.ring.shadow');
    }

    .p-message-success .p-message-close-button:hover {
        background: dt('message.success.close.button.hover.background');
    }

    .p-message-success.p-message-outlined {
        color: dt('message.success.outlined.color');
        outline-color: dt('message.success.outlined.border.color');
    }

    .p-message-success.p-message-simple {
        color: dt('message.success.simple.color');
    }

    .p-message-warn {
        background: dt('message.warn.background');
        outline-color: dt('message.warn.border.color');
        color: dt('message.warn.color');
        box-shadow: dt('message.warn.shadow');
    }

    .p-message-warn .p-message-close-button:focus-visible {
        outline-color: dt('message.warn.close.button.focus.ring.color');
        box-shadow: dt('message.warn.close.button.focus.ring.shadow');
    }

    .p-message-warn .p-message-close-button:hover {
        background: dt('message.warn.close.button.hover.background');
    }

    .p-message-warn.p-message-outlined {
        color: dt('message.warn.outlined.color');
        outline-color: dt('message.warn.outlined.border.color');
    }

    .p-message-warn.p-message-simple {
        color: dt('message.warn.simple.color');
    }

    .p-message-error {
        background: dt('message.error.background');
        outline-color: dt('message.error.border.color');
        color: dt('message.error.color');
        box-shadow: dt('message.error.shadow');
    }

    .p-message-error .p-message-close-button:focus-visible {
        outline-color: dt('message.error.close.button.focus.ring.color');
        box-shadow: dt('message.error.close.button.focus.ring.shadow');
    }

    .p-message-error .p-message-close-button:hover {
        background: dt('message.error.close.button.hover.background');
    }

    .p-message-error.p-message-outlined {
        color: dt('message.error.outlined.color');
        outline-color: dt('message.error.outlined.border.color');
    }

    .p-message-error.p-message-simple {
        color: dt('message.error.simple.color');
    }

    .p-message-secondary {
        background: dt('message.secondary.background');
        outline-color: dt('message.secondary.border.color');
        color: dt('message.secondary.color');
        box-shadow: dt('message.secondary.shadow');
    }

    .p-message-secondary .p-message-close-button:focus-visible {
        outline-color: dt('message.secondary.close.button.focus.ring.color');
        box-shadow: dt('message.secondary.close.button.focus.ring.shadow');
    }

    .p-message-secondary .p-message-close-button:hover {
        background: dt('message.secondary.close.button.hover.background');
    }

    .p-message-secondary.p-message-outlined {
        color: dt('message.secondary.outlined.color');
        outline-color: dt('message.secondary.outlined.border.color');
    }

    .p-message-secondary.p-message-simple {
        color: dt('message.secondary.simple.color');
    }

    .p-message-contrast {
        background: dt('message.contrast.background');
        outline-color: dt('message.contrast.border.color');
        color: dt('message.contrast.color');
        box-shadow: dt('message.contrast.shadow');
    }

    .p-message-contrast .p-message-close-button:focus-visible {
        outline-color: dt('message.contrast.close.button.focus.ring.color');
        box-shadow: dt('message.contrast.close.button.focus.ring.shadow');
    }

    .p-message-contrast .p-message-close-button:hover {
        background: dt('message.contrast.close.button.hover.background');
    }

    .p-message-contrast.p-message-outlined {
        color: dt('message.contrast.outlined.color');
        outline-color: dt('message.contrast.outlined.border.color');
    }

    .p-message-contrast.p-message-simple {
        color: dt('message.contrast.simple.color');
    }

    .p-message-text {
        font-size: dt('message.text.font.size');
        font-weight: dt('message.text.font.weight');
    }

    .p-message-icon {
        font-size: dt('message.icon.size');
        width: dt('message.icon.size');
        height: dt('message.icon.size');
    }

    .p-message-sm .p-message-content {
        padding: dt('message.content.sm.padding');
    }

    .p-message-sm .p-message-text {
        font-size: dt('message.text.sm.font.size');
    }

    .p-message-sm .p-message-icon {
        font-size: dt('message.icon.sm.size');
        width: dt('message.icon.sm.size');
        height: dt('message.icon.sm.size');
    }

    .p-message-sm .p-message-close-icon {
        font-size: dt('message.close.icon.sm.size');
        width: dt('message.close.icon.sm.size');
        height: dt('message.close.icon.sm.size');
    }

    .p-message-lg .p-message-content {
        padding: dt('message.content.lg.padding');
    }

    .p-message-lg .p-message-text {
        font-size: dt('message.text.lg.font.size');
    }

    .p-message-lg .p-message-icon {
        font-size: dt('message.icon.lg.size');
        width: dt('message.icon.lg.size');
        height: dt('message.icon.lg.size');
    }

    .p-message-lg .p-message-close-icon {
        font-size: dt('message.close.icon.lg.size');
        width: dt('message.close.icon.lg.size');
        height: dt('message.close.icon.lg.size');
    }

    .p-message-outlined {
        background: transparent;
        outline-width: dt('message.outlined.border.width');
    }

    .p-message-simple {
        background: transparent;
        outline-color: transparent;
        box-shadow: none;
    }

    .p-message-simple .p-message-content {
        padding: dt('message.simple.content.padding');
    }

    .p-message-outlined .p-message-close-button:hover,
    .p-message-simple .p-message-close-button:hover {
        background: transparent;
    }

    .p-message-enter-active {
        animation: p-animate-message-enter 0.3s ease-out forwards;
        overflow: hidden;
    }

    .p-message-leave-active {
        animation: p-animate-message-leave 0.15s ease-in forwards;
        overflow: hidden;
    }

    @keyframes p-animate-message-enter {
        from {
            opacity: 0;
            grid-template-rows: 0fr;
        }
        to {
            opacity: 1;
            grid-template-rows: 1fr;
        }
    }

    @keyframes p-animate-message-leave {
        from {
            opacity: 1;
            grid-template-rows: 1fr;
        }
        to {
            opacity: 0;
            margin: 0;
            grid-template-rows: 0fr;
        }
    }
`,classes:{root:function(e){var t=e.props;return[`p-message p-component p-message-`+t.severity,{"p-message-outlined":t.variant===`outlined`,"p-message-simple":t.variant===`simple`,"p-message-sm":t.size===`small`,"p-message-lg":t.size===`large`}]},contentWrapper:`p-message-content-wrapper`,content:`p-message-content`,icon:`p-message-icon`,text:`p-message-text`,closeButton:`p-message-close-button`,closeIcon:`p-message-close-icon`}}),M={name:`BaseMessage`,extends:w,props:{severity:{type:String,default:`info`},closable:{type:Boolean,default:!1},life:{type:Number,default:null},icon:{type:String,default:void 0},closeIcon:{type:String,default:void 0},closeButtonProps:{type:null,default:null},size:{type:String,default:null},variant:{type:String,default:null}},style:j,provide:function(){return{$pcMessage:this,$parentInstance:this}}};function N(e){"@babel/helpers - typeof";return N=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},N(e)}function P(e,t,n){return(t=F(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function F(e){var t=I(e,`string`);return N(t)==`symbol`?t:t+``}function I(e,t){if(N(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(N(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var L={name:`Message`,extends:M,inheritAttrs:!1,emits:[`close`,`life-end`],timeout:null,data:function(){return{visible:!0}},mounted:function(){var e=this;this.life&&setTimeout(function(){e.visible=!1,e.$emit(`life-end`)},this.life)},methods:{close:function(e){this.visible=!1,this.$emit(`close`,e)}},computed:{closeAriaLabel:function(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.close:void 0},dataP:function(){return T(P(P({outlined:this.variant===`outlined`,simple:this.variant===`simple`},this.severity,this.severity),this.size,this.size))}},directives:{ripple:b},components:{TimesIcon:x}};function R(e){"@babel/helpers - typeof";return R=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},R(e)}function z(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function B(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?z(Object(n),!0).forEach(function(t){V(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):z(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function V(e,t,n){return(t=H(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function H(e){var t=U(e,`string`);return R(t)==`symbol`?t:t+``}function U(e,t){if(R(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(R(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var W=[`data-p`],G=[`data-p`],K=[`data-p`],q=[`aria-label`,`data-p`],J=[`data-p`];function Y(c,u,d,f,p,m){var b=r(`TimesIcon`),x=a(`ripple`);return o(),l(y,t({name:`p-message`,appear:``},c.ptmi(`transition`)),{default:g(function(){return[p.visible?(o(),v(`div`,t({key:0,class:c.cx(`root`),role:`alert`,"aria-live":`assertive`,"aria-atomic":`true`,"data-p":m.dataP},c.ptm(`root`)),[_(`div`,t({class:c.cx(`contentWrapper`)},c.ptm(`contentWrapper`)),[c.$slots.container?n(c.$slots,`container`,{key:0,closeCallback:m.close}):(o(),v(`div`,t({key:1,class:c.cx(`content`),"data-p":m.dataP},c.ptm(`content`)),[n(c.$slots,`icon`,{class:e(c.cx(`icon`))},function(){return[(o(),l(s(c.icon?`span`:null),t({class:[c.cx(`icon`),c.icon],"data-p":m.dataP},c.ptm(`icon`)),null,16,[`class`,`data-p`]))]}),c.$slots.default?(o(),v(`div`,t({key:0,class:c.cx(`text`),"data-p":m.dataP},c.ptm(`text`)),[n(c.$slots,`default`)],16,K)):h(``,!0),c.closable?i((o(),v(`button`,t({key:1,class:c.cx(`closeButton`),"aria-label":m.closeAriaLabel,type:`button`,onClick:u[0]||=function(e){return m.close(e)},"data-p":m.dataP},B(B({},c.closeButtonProps),c.ptm(`closeButton`))),[n(c.$slots,`closeicon`,{},function(){return[c.closeIcon?(o(),v(`i`,t({key:0,class:[c.cx(`closeIcon`),c.closeIcon],"data-p":m.dataP},c.ptm(`closeIcon`)),null,16,J)):(o(),l(b,t({key:1,class:[c.cx(`closeIcon`),c.closeIcon],"data-p":m.dataP},c.ptm(`closeIcon`)),null,16,[`class`,`data-p`]))]})],16,q)),[[x]]):h(``,!0)],16,G))],16)],16,W)):h(``,!0)]}),_:3},16)}L.render=Y;var X={class:`min-h-80 relative`},Z={class:`flex left-0 top-0 right-0 bottom-0 mt-3 bg-white/50 items-center justify-center absolute z-10`},Q={class:`flex flex-col items-center gap-3`},$={key:0,class:`text-lg text-surface-500 mt-4`},ee={key:1,class:`text-lg text-surface-500 mt-4`},te={key:0,class:`card bg-transparent m-3`},ne=[`innerHTML`],re={key:1},ie={key:0,class:`dynamic-form`},ae=c({__name:`EntityForm`,props:{customEntityName:{},customEntityId:{},customFormData:{},manageCollection:{type:Boolean,default:!0},enableRedirect:{type:Boolean,default:!0},fieldsSpacing:{}},emits:[`emitEntity`],setup(e,{emit:t}){let n=d(async()=>{N.value=!0;try{return await D(()=>import(`./Form-TbiATRUh.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]))}finally{N.value=!1}}),r=e,{entityName:a,entityFormFields:s,loading:c,request_error:l,loadFieldsAndEntity:b,entitySubmit:x,isNewEntity:C}=k(r.customEntityName,r.customEntityId),w=E(),T=t,j=p(null),M=async()=>{let e=await b();j.value=e.formKey},N=p(!0);m(async()=>{M()});let P=e=>{let t=e.action||`edit`;x(e.formData).then(e=>{if(T(`emitEntity`,{action:t,formData:e}),r.enableRedirect&&t===`edit`){if(C.value){let t=`/entity-collection/`+a.value+`/edit/`+e.id;w.replace(t)}}else if(r.enableRedirect&&t===`collection`){let e=`/entity-collection/`+a.value+`/list`;w.replace(e)}}).catch(e=>{console.error(`handleSubmit error`,e)})};return(t,a)=>(o(),v(`div`,X,[i(_(`div`,Z,[_(`div`,Q,[f(u(A),{style:{width:`70px`,height:`70px`}}),u(s).length===0||N.value?(o(),v(`span`,$,` Chargement du formulaire... `)):(o(),v(`span`,ee,`Sauvegarde en cours...`))])],512),[[S,(u(c)||u(s).length===0||N.value)&&!u(l)]]),u(l)&&(!u(l).status||u(l).error)?(o(),v(`div`,te,[f(u(L),{closable:``,severity:`error`},{icon:g(()=>[f(u(O),{class:`w-4 h-4`})]),default:g(()=>[u(l).error&&u(l).error.data&&u(l).error.data.detail?(o(),v(`div`,{key:0,innerHTML:u(l).error.data.detail},null,8,ne)):(o(),v(`div`,re,`Une erreur est survenue lors du chargement du formulaire.`))]),_:1})])):h(``,!0),f(y,{name:`fade_load_form_entity`},{default:g(()=>[u(s).length>0&&j.value?(o(),v(`div`,ie,[f(u(n),{formFields:u(s),overrideValues:e.customFormData,formKey:j.value,loading:u(c),request_error:u(l),fieldsSpacing:r.fieldsSpacing,manageCollection:r.manageCollection===void 0||r.manageCollection,onSubmit_form:P},null,8,[`formFields`,`overrideValues`,`formKey`,`loading`,`request_error`,`fieldsSpacing`,`manageCollection`])])):h(``,!0)]),_:1})]))}});export{L as n,ae as t};