import{At as e,E as t,F as n,I as r,M as i,Nt as a,P as o,R as s,_ as c,c as l,dt as u,h as d,it as f,l as p,m,o as h,q as g,r as _,s as v,u as y}from"./runtime-core.esm-bundler-BMC9nYng.js";import{r as b,t as x}from"./basecomponent-Fn6DjC9O.js";import{H as S,j as C,p as w,v as T}from"./index-DLpCgvj7.js";var E=b.extend({name:`breadcrumb`,style:`
    .p-breadcrumb {
        background: dt('breadcrumb.background');
        padding: dt('breadcrumb.padding');
        overflow-x: auto;
    }

    .p-breadcrumb-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        gap: dt('breadcrumb.gap');
    }

    .p-breadcrumb-separator {
        display: flex;
        align-items: center;
        color: dt('breadcrumb.separator.color');
    }

    .p-breadcrumb-separator-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-breadcrumb::-webkit-scrollbar {
        display: none;
    }

    .p-breadcrumb-item-link {
        text-decoration: none;
        display: flex;
        align-items: center;
        gap: dt('breadcrumb.item.gap');
        transition:
            background dt('breadcrumb.transition.duration'),
            color dt('breadcrumb.transition.duration'),
            outline-color dt('breadcrumb.transition.duration'),
            box-shadow dt('breadcrumb.transition.duration');
        border-radius: dt('breadcrumb.item.border.radius');
        outline-color: transparent;
        color: dt('breadcrumb.item.color');
    }

    .p-breadcrumb-item-link:focus-visible {
        box-shadow: dt('breadcrumb.item.focus.ring.shadow');
        outline: dt('breadcrumb.item.focus.ring.width') dt('breadcrumb.item.focus.ring.style') dt('breadcrumb.item.focus.ring.color');
        outline-offset: dt('breadcrumb.item.focus.ring.offset');
    }

    .p-breadcrumb-item-link:hover .p-breadcrumb-item-label {
        color: dt('breadcrumb.item.hover.color');
    }

    .p-breadcrumb-item-label {
        transition: inherit;
    }

    .p-breadcrumb-item-icon {
        color: dt('breadcrumb.item.icon.color');
        transition: inherit;
    }

    .p-breadcrumb-item-link:hover .p-breadcrumb-item-icon {
        color: dt('breadcrumb.item.icon.hover.color');
    }
`,classes:{root:`p-breadcrumb p-component`,list:`p-breadcrumb-list`,homeItem:`p-breadcrumb-home-item`,separator:`p-breadcrumb-separator`,separatorIcon:`p-breadcrumb-separator-icon`,item:function(e){return[`p-breadcrumb-item`,{"p-disabled":e.instance.disabled()}]},itemLink:`p-breadcrumb-item-link`,itemIcon:`p-breadcrumb-item-icon`,itemLabel:`p-breadcrumb-item-label`}}),D={name:`BaseBreadcrumb`,extends:x,props:{model:{type:Array,default:null},home:{type:null,default:null}},style:E,provide:function(){return{$pcBreadcrumb:this,$parentInstance:this}}},O={name:`BreadcrumbItem`,hostName:`Breadcrumb`,extends:x,props:{item:null,templates:null,index:null},methods:{onClick:function(e){this.item.command&&this.item.command({originalEvent:e,item:this.item})},visible:function(){return typeof this.item.visible==`function`?this.item.visible():this.item.visible!==!1},disabled:function(){return typeof this.item.disabled==`function`?this.item.disabled():this.item.disabled},label:function(){return typeof this.item.label==`function`?this.item.label():this.item.label},isCurrentUrl:function(){var e=this.item,t=e.to,n=e.url,r=typeof window<`u`?window.location.pathname:``;return t===r||n===r?`page`:void 0}},computed:{ptmOptions:function(){return{context:{item:this.item,index:this.index}}},getMenuItemProps:function(){var e=this;return{action:t({class:this.cx(`itemLink`),"aria-current":this.isCurrentUrl(),onClick:function(t){return e.onClick(t)}},this.ptm(`itemLink`,this.ptmOptions)),icon:t({class:[this.cx(`icon`),this.item.icon]},this.ptm(`icon`,this.ptmOptions)),label:t({class:this.cx(`label`)},this.ptm(`label`,this.ptmOptions))}}}},k=[`href`,`target`,`aria-current`];function A(n,r,o,c,u,d){return d.visible()?(i(),y(`li`,t({key:0,class:[n.cx(`item`),o.item.class]},n.ptm(`item`,d.ptmOptions)),[o.templates.item?(i(),l(s(o.templates.item),{key:1,item:o.item,label:d.label(),props:d.getMenuItemProps},null,8,[`item`,`label`,`props`])):(i(),y(`a`,t({key:0,href:o.item.url||`#`,class:n.cx(`itemLink`),target:o.item.target,"aria-current":d.isCurrentUrl(),onClick:r[0]||=function(){return d.onClick&&d.onClick.apply(d,arguments)}},n.ptm(`itemLink`,d.ptmOptions)),[o.templates&&o.templates.itemicon?(i(),l(s(o.templates.itemicon),{key:0,item:o.item,class:e(n.cx(`itemIcon`,d.ptmOptions))},null,8,[`item`,`class`])):o.item.icon?(i(),y(`span`,t({key:1,class:[n.cx(`itemIcon`),o.item.icon]},n.ptm(`itemIcon`,d.ptmOptions)),null,16)):p(``,!0),o.item.label?(i(),y(`span`,t({key:2,class:n.cx(`itemLabel`)},n.ptm(`itemLabel`,d.ptmOptions)),a(d.label()),17)):p(``,!0)],16,k))],16)):p(``,!0)}O.render=A;var j={name:`Breadcrumb`,extends:D,inheritAttrs:!1,components:{BreadcrumbItem:O,ChevronRightIcon:w}};function M(e,a,s,c,u,f){var m=r(`BreadcrumbItem`),h=r(`ChevronRightIcon`);return i(),y(`nav`,t({class:e.cx(`root`)},e.ptmi(`root`)),[v(`ol`,t({class:e.cx(`list`)},e.ptm(`list`)),[e.home?(i(),l(m,t({key:0,item:e.home,class:e.cx(`homeItem`),templates:e.$slots,pt:e.pt,unstyled:e.unstyled},e.ptm(`homeItem`)),null,16,[`item`,`class`,`templates`,`pt`,`unstyled`])):p(``,!0),(i(!0),y(_,null,o(e.model,function(r,a){return i(),y(_,{key:r.label+`_`+a},[e.home||a!==0?(i(),y(`li`,t({key:0,class:e.cx(`separator`)},{ref_for:!0},e.ptm(`separator`)),[n(e.$slots,`separator`,{},function(){return[d(h,t({"aria-hidden":`true`,class:e.cx(`separatorIcon`)},{ref_for:!0},e.ptm(`separatorIcon`)),null,16,[`class`])]})],16)):p(``,!0),d(m,{item:r,index:a,templates:e.$slots,pt:e.pt,unstyled:e.unstyled},null,8,[`item`,`index`,`templates`,`pt`,`unstyled`])],64)}),128))],16)],16)}j.render=M;var N={class:`custombreadcrund bg-surface-100`},P=[`href`,`onClick`],F={class:`text-primary font-semibold`},I=[`href`,`target`],L={class:`text-surface-700 dark:text-surface-0`},R=c({__name:`CustomBreadCrumb`,props:{home:{},model:{}},setup(e){let n=S(),o=e,c=h(()=>o.home??{icon:C,route:`/`,label:`Tableau de bord`}),f=h(()=>{let e=[],t=n.matched;return t.forEach((r,i)=>{if(i!==0||r.path!==`/`){if(r.path==`/form/:entity`){let t=n.params.entity;e.push({label:String(t),route:`/`+t,class:`text-primary font-semibold`});let i=r.meta?.title||r.name||`Page`;e.push({label:String(i)})}else{let n=r.meta?.title||r.name||`Page`;i===t.length-1?e.push({label:String(n)}):e.push({label:String(n),route:r.path,class:`text-primary font-semibold`})}}}),e});return(e,n)=>{let o=r(`router-link`);return i(),y(`div`,N,[d(u(j),{home:c.value,model:f.value,class:`bg-surface-100`},{item:g(({item:e,props:n})=>[e.route?(i(),l(o,{key:0,to:e.route,custom:``},{default:g(({href:r,navigate:o})=>[v(`a`,t({href:r},n.action,{onClick:o}),[e.icon?(i(),l(s(e.icon),{key:0,class:`text-color`})):p(``,!0),v(`span`,F,a(e.label),1)],16,P)]),_:2},1032,[`to`])):(i(),y(`a`,t({key:1,href:e.url,target:e.target},n.action),[v(`span`,L,a(e.label),1)],16,I))]),separator:g(()=>[...n[0]||=[v(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,class:`p-icon p-breadcrumb-separator-icon`,"aria-hidden":`true`,"data-pc-section":`separatoricon`},[v(`path`,{d:`M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z`,fill:`currentColor`})],-1)]]),_:1},8,[`home`,`model`])])}}}),z={class:`header-page`},B={class:`mb-2 text-2xl font-bold`},V={key:0,class:`ml-2 text-sm bg-primary-100 text-primary-700 px-2 py-1 rounded-full`},H={class:`flex justify-between items-start`},U={key:0},W={class:`text-gray-500`},G={class:`text-sm text-gray-500 mt-2`},K=c({__name:`HeaderPage`,props:{title:{},description:{},subtitle:{},badge:{}},setup(e){let t=e,r=T(),o=h(()=>t.title?t.title:r.title),s=h(()=>t.description?t.description:r.description),c=f({icon:C,route:`/`}),l=f([{label:`Administration`,route:`/admin`},{label:`Utilisateurs`,route:`/admin/users`},{label:`Modifier`}]);return(t,r)=>(i(),y(_,null,[v(`div`,z,[v(`h2`,B,[m(a(o.value)+` `,1),e.badge?(i(),y(`span`,V,a(e.badge),1)):p(``,!0)]),v(`div`,H,[s.value||e.subtitle?(i(),y(`div`,U,[v(`div`,W,a(s.value),1),v(`p`,G,a(e.subtitle),1)])):p(``,!0),v(`div`,null,[n(t.$slots,`actions`)])])]),d(R,{home:c.value,model:l.value},null,8,[`home`,`model`])],64))}});export{K as t};