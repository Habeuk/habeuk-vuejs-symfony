import{At as e,E as t,F as n,M as r,P as i,R as a,_ as o,c as s,dt as c,h as l,it as u,l as d,p as f,q as p,r as m,s as h,u as g}from"./runtime-core.esm-bundler-BMC9nYng.js";import{r as _,t as v}from"./basecomponent-Fn6DjC9O.js";import{n as y}from"./baseicon-NG106sJq.js";import{I as b,P as x,V as S,W as C,b as w,j as T}from"./index-DLpCgvj7.js";import{t as E}from"./chip-DFmHlFf8.js";import{t as D}from"./card-DAsCRCmC.js";var O=S({name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,key:`1fyvmf`}]]}),k=S({name:`headphones`,size:24,node:[[`path`,{d:`M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3`,key:`1xhozi`}]]}),A=_.extend({name:`divider`,style:`
    .p-divider-horizontal {
        display: flex;
        width: 100%;
        position: relative;
        align-items: center;
        margin: dt('divider.horizontal.margin');
        padding: dt('divider.horizontal.padding');
    }

    .p-divider-horizontal:before {
        position: absolute;
        display: block;
        inset-block-start: 50%;
        inset-inline-start: 0;
        width: 100%;
        content: '';
        border-block-start: 1px solid dt('divider.border.color');
    }

    .p-divider-horizontal .p-divider-content {
        padding: dt('divider.horizontal.content.padding');
    }

    .p-divider-vertical {
        min-height: 100%;
        display: flex;
        position: relative;
        justify-content: center;
        margin: dt('divider.vertical.margin');
        padding: dt('divider.vertical.padding');
    }

    .p-divider-vertical:before {
        position: absolute;
        display: block;
        inset-block-start: 0;
        inset-inline-start: 50%;
        height: 100%;
        content: '';
        border-inline-start: 1px solid dt('divider.border.color');
    }

    .p-divider.p-divider-vertical .p-divider-content {
        padding: dt('divider.vertical.content.padding');
    }

    .p-divider-content {
        z-index: 1;
        background: dt('divider.content.background');
        color: dt('divider.content.color');
    }

    .p-divider-solid.p-divider-horizontal:before {
        border-block-start-style: solid;
    }

    .p-divider-solid.p-divider-vertical:before {
        border-inline-start-style: solid;
    }

    .p-divider-dashed.p-divider-horizontal:before {
        border-block-start-style: dashed;
    }

    .p-divider-dashed.p-divider-vertical:before {
        border-inline-start-style: dashed;
    }

    .p-divider-dotted.p-divider-horizontal:before {
        border-block-start-style: dotted;
    }

    .p-divider-dotted.p-divider-vertical:before {
        border-inline-start-style: dotted;
    }

    .p-divider-left:dir(rtl),
    .p-divider-right:dir(rtl) {
        flex-direction: row-reverse;
    }
`,classes:{root:function(e){var t=e.props;return[`p-divider p-component`,`p-divider-`+t.layout,`p-divider-`+t.type,{"p-divider-left":t.layout===`horizontal`&&(!t.align||t.align===`left`)},{"p-divider-center":t.layout===`horizontal`&&t.align===`center`},{"p-divider-right":t.layout===`horizontal`&&t.align===`right`},{"p-divider-top":t.layout===`vertical`&&t.align===`top`},{"p-divider-center":t.layout===`vertical`&&(!t.align||t.align===`center`)},{"p-divider-bottom":t.layout===`vertical`&&t.align===`bottom`}]},content:`p-divider-content`},inlineStyles:{root:function(e){var t=e.props;return{justifyContent:t.layout===`horizontal`?t.align===`center`||t.align===null?`center`:t.align===`left`?`flex-start`:t.align===`right`?`flex-end`:null:null,alignItems:t.layout===`vertical`?t.align===`center`||t.align===null?`center`:t.align===`top`?`flex-start`:t.align===`bottom`?`flex-end`:null:null}}}}),j={name:`BaseDivider`,extends:v,props:{align:{type:String,default:null},layout:{type:String,default:`horizontal`},type:{type:String,default:`solid`}},style:A,provide:function(){return{$pcDivider:this,$parentInstance:this}}};function M(e){"@babel/helpers - typeof";return M=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},M(e)}function N(e,t,n){return(t=P(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function P(e){var t=F(e,`string`);return M(t)==`symbol`?t:t+``}function F(e,t){if(M(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(M(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var I={name:`Divider`,extends:j,inheritAttrs:!1,computed:{dataP:function(){return y(N(N(N({},this.align,this.align),this.layout,this.layout),this.type,this.type))}}},L=[`aria-orientation`,`data-p`],R=[`data-p`];function z(e,i,a,o,s,c){return r(),g(`div`,t({class:e.cx(`root`),style:e.sx(`root`),role:`separator`,"aria-orientation":e.layout,"data-p":c.dataP},e.ptmi(`root`)),[e.$slots.default?(r(),g(`div`,t({key:0,class:e.cx(`content`),"data-p":c.dataP},e.ptm(`content`)),[n(e.$slots,`default`)],16,R)):d(``,!0)],16,L)}I.render=z;var B={class:`not-found-container`},V={class:`floating-shapes`},H={class:`content-wrapper`},U={class:`actions-grid`},W={class:`action-content`},G={class:`action-icon bg-primary-100 text-primary-600`},K={class:`action-content`},q={class:`action-icon bg-blue-100 text-blue-600`},J={class:`action-content`},Y={class:`action-icon bg-green-100 text-green-600`},X={class:`quick-links`},Z={class:`links-container`},Q=C(o({__name:`NotFoundViewAnimate`,setup(t){let n=u([{path:`/app/entity-collection/Customer/list`,label:`Clients`,icon:w},{path:`/app/entity-collection/Quote/list`,label:`Devis`,icon:x},{path:`/app/entity-collection/Invoice/list`,label:`Factures`,icon:b}]),o=()=>{};return(t,u)=>(r(),g(`div`,B,[h(`div`,V,[(r(),g(m,null,i(6,t=>h(`div`,{key:t,class:e([`shape`,`shape-${t}`])},null,2)),64))]),h(`div`,H,[u[9]||=f(`<div class="error-code" data-v-a6ab0397><span class="digit" data-v-a6ab0397>4</span><span class="digit zero" data-v-a6ab0397><span class="glitch" data-v-a6ab0397>0</span></span><span class="digit" data-v-a6ab0397>4</span></div><h1 class="error-title" data-v-a6ab0397><span class="gradient-text" data-v-a6ab0397>Page non trouvée</span></h1><p class="error-description" data-v-a6ab0397> Oups ! Il semblerait que cette page se soit perdue dans l&#39;espace-temps. <br class="hidden sm:block" data-v-a6ab0397> Pas de panique, voici quelques options pour vous aider : </p>`,3),h(`div`,U,[l(c(D),{class:`action-card`,onClick:u[0]||=e=>t.$router.push(`/app/dashboard`)},{content:p(()=>[h(`div`,W,[h(`div`,G,[l(c(T),{class:`w-6 h-6`})]),u[2]||=h(`h3`,{class:`action-title`},`Accueil`,-1),u[3]||=h(`p`,{class:`action-description`},`Retourner à la page d'accueil`,-1)])]),_:1}),l(c(D),{class:`action-card`,onClick:o},{content:p(()=>[h(`div`,K,[h(`div`,q,[l(c(k),{class:`w-6 h-6`})]),u[4]||=h(`h3`,{class:`action-title`},`Support`,-1),u[5]||=h(`p`,{class:`action-description`},`Contacter notre équipe`,-1)])]),_:1}),l(c(D),{class:`action-card`,onClick:u[1]||=e=>t.$router.push(`/`)},{content:p(()=>[h(`div`,J,[h(`div`,Y,[l(c(O),{class:`w-6 h-6`})]),u[6]||=h(`h3`,{class:`action-title`},`Documentation`,-1),u[7]||=h(`p`,{class:`action-description`},`Consulter notre documentation`,-1)])]),_:1})]),h(`div`,X,[l(c(I),{align:`center`,class:`w-full`},{default:p(()=>[...u[8]||=[h(`span`,{class:`text-gray-400`},`Liens rapides`,-1)]]),_:1}),h(`div`,Z,[(r(!0),g(m,null,i(n.value,e=>(r(),s(c(E),{key:e.path,label:e.label,class:`quick-link`,onClick:n=>t.$router.push(e.path)},{icon:p(()=>[(r(),s(a(e.icon),{class:`w-4 h-4`}))]),_:2},1032,[`label`,`onClick`]))),128))])])])]))}}),[[`__scopeId`,`data-v-a6ab0397`]]);export{Q as default};