import{t as e}from"./types-DimNS8gb.js";import{n as t,o as n,r}from"./loadEvents-DD-gLiHD.js";var i=localStorage.getItem(`loggedUser`);i||(window.location.href=`../../index.html`),n(async function(){let a=await r(),o=await t();if(!a||!o)return;let s=o,c=a;if(!i)return;let l=[],u;try{let t=await fetch(`http://localhost:3000/users`);if(!t.ok)throw Error(`Erro HTTPS ${t.status}`);let n=[],r=await t.json();for(let t of r)n.push(e.fromJSON(t));if(u=n.find(e=>e.getUsername().toLowerCase()===i.toLowerCase()),!u){localStorage.removeItem(`loggedUser`),alert(`Erro de sessão, usuário inexistente`),window.location.href=`../../index.html`;return}l=n.filter(e=>e.getUsername().toLowerCase()!==i.toLowerCase())}catch(e){console.log(`não foi possível acessar o banco de dados`,e);return}n(`.lobby-switch`).on(`click`,async function(){if(!u)return;let e=!u.isAvailable();u.setAvailable(e);try{let t=await fetch(`http://localhost:3000/users/${u.getID()}`,{method:`PATCH`,headers:{"Content-Type":`application/json`},body:JSON.stringify({available:e})});if(!t.ok)throw Error(`Erro HTTP ${t.status}`)}catch(t){u.setAvailable(!e),console.error(`Erro ao atualizar disponibilidade:`,t)}d(u.isAvailable())});function d(e){if(n(`.lobby-switch`).attr(`aria-checked`,String(e)),!u)return;let t=`<img
              src="${s.find(e=>e.displayName===u.getFAgent())?.displayIcon}"
              alt="Avatar"
              class="user-avatar rounded-3"
            />
            <figcaption class="d-flex flex-column lh-sm">
              <span class="user-name fw-bold text-white">${u.getUsername()}</span>
              <span class="user-status">${e?`Online`:`Offline`}</span>
              </figcaption>`;n(`#miniperfil`).empty().append(t)}d(u.isAvailable());let f=[`FERRO`,`BRONZE`,`PRATA`,`OURO`,`PLATINA`,`DIAMANTE`,`ASCENDENTE`,`IMORTAL`,`RADIANTE`],p=[`I`,`II`,`III`];function m(e,t){let n=f.indexOf(e);if(e===`RADIANTE`)return 24;let r=p.indexOf(t);return n*3+(r===-1?0:r)}let h=u.getSRank(),g=u.getRank(),_=f.indexOf(g),v,y,b,x;_===0?(y=1,v=0,b=`I`,x=h):_===7?(v=6,y=8,b=h,x=``):_===8?(y=8,v=7,b=`I`,x=``):(v=_-1,y=_+1,b=h,x=h);let S=m(f[v],b),C=m(f[y],x),w=`${f[v]} ${b}`.trim(),T=`${f[y]} ${x}`.trim(),E=`<figure class="d-flex align-items-center gap-2 mb-0">
                    <span class="elo-icon-wrapper rounded-2">
                      <img src="${c.find(e=>e.divisionName===f[v])?.largeIcon}" alt="${f[v]}" />
                    </span>
                    <figcaption class="d-flex flex-column lh-1">
                      <strong class="small text-white">${w}</strong>
                      <small class="text-muted-custom">Mínimo</small>
                    </figcaption>
                  </figure>  
                  <i class="bi bi-arrow-left-right text-muted-custom fs-6"></i>
                  <figure class="d-flex align-items-center gap-2 mb-0">
                    <span class="elo-icon-wrapper rounded-2">
                      <img src="${c.find(e=>e.divisionName===f[y])?.largeIcon}" alt="${f[y]}" />
                    </span>
                    <figcaption class="d-flex flex-column lh-1">
                      <strong class="small text-white">${T}</strong>
                      <small class="text-muted-custom">Máximo</small>
                    </figcaption>
                  </figure>`;n(`.elo-range-box`).append(E);let D=4;function O(){let e=[],t=n(`input[name='flt-roles']:checked`);for(let n=0;n<t.length;n++){let r=t[n];e.push(r.value)}let r=[],i=n(`input[name='flt-comms']:checked`);for(let e=0;e<i.length;e++){let t=i[e];r.push(t.value)}let a=l.filter(t=>{let n=m(t.getRank(),t.getSRank()),i=n>=S&&n<=C,a=t.getATimes().some(e=>u.getATimes().includes(e)),o=e.length===0||t.getRoles().some(t=>e.includes(t)),s=r.length===0||t.getCommunication().some(e=>r.includes(e));return t.isAvailable()&&i&&a&&o&&s});return k(a),a}n(`input[name='flt-roles'], input[name='flt-comms']`).on(`change`,function(){D=4,O()}),n(`#btn-todas`).on(`click`,()=>{D=4,n(`input[name='flt-roles']`).prop(`checked`,!0),O()}),n(`#btn-limpar`).on(`click`,()=>{D=4,n(`input[name='flt-roles'], input[name='flt-comms']`).prop(`checked`,!1),O()}),n(`#load-more`).on(`click`,function(){D+=4,O()});async function k(e){n(`#card-list`).empty();function t(e){let t=``;for(let n of e)n===`Chat`?t+=`<i class="bi bi-chat-dots-fill"></i>
`:n===`Voip`?t+=`<i class="bi bi-mic-fill"></i>
`:n===`Discord`&&(t+=`<i class="bi bi-discord"></i>
`);return t}function r(e){let t=``;for(let n of e)n===`Duelista`?t+=`<img src="../../roles/duelista.webp" alt="duelista" />
`:n===`Sentinela`?t+=`<img src="../../roles/sentinela.webp" alt="sentinela" />
`:n===`Iniciador`?t+=`<img src="../../roles/iniciador.webp" alt="iniciador" />
`:n===`Controlador`&&(t+=`<img src="../../roles/controlador.webp" alt="controlador" />
`);return t}function i(e){let t=``;for(let n of e.getQAgents()){let r=`agent-pill`;n===e.getFAgent()?r+=` fav`:e.getPAgents().includes(n)&&(r+=` pref`),t+=`<li class="col-3"><span class="${r}">${n}</span></li>\n`}return t}let a=Math.min(D,e.length);for(let o=0;o<a;o++){let a=`<div class="col">
                <article class="player-card p-3 d-flex flex-column gap-3">
                  <header class="d-flex align-items-center justify-content-between">
                    <figure class="d-flex align-items-center gap-3 mb-0">
                      <img src="${s.find(t=>t.displayName===e[o].getFAgent())?.displayIcon}" alt="${e[o].getFAgent()}" class="player-avatar" />
                      <figcaption>
                        <h3 class="fs-5 fw-bold text-white m-0">${e[o].getUsername()}</h3>
                      </figcaption>
                    </figure>
                    <span class="player-rank-badge d-flex align-items-center gap-1">
                      <img src="${c.find(t=>t.divisionName===e[o].getRank())?.largeIcon}" alt="${e[o].getRank()}" width="18" height="18" />
                      <span>${e[o].getRank()} ${e[o].getSRank()}</span>
                    </span>
                  </header>

                  <section class="player-info-box p-2 rounded-3">
                    <div
                      class="d-flex align-items-center justify-content-between pb-2 mb-2 border-bottom border-secondary border-opacity-25"
                    >
                      <div class="d-flex align-items-center gap-2">
                        <i class="bi bi-clock text-primary"></i>
                        <div class="d-flex flex-column lh-1">
                          <small class="text-secondary mb-1">Disponibilidade</small>
                          <span class="d-flex align-items-center gap-1">
                            <span class="dot-available"></span>
                            <span class="badge bg-danger">Disponível</span>
                          </span>
                        </div>
                      </div>
                      <span
                        class="comm-icons-pill d-flex align-items-center gap-2 px-3 py-1 rounded-2"
                      >
                        ${t(e[o].getCommunication())}
                      </span>
                    </div>

                    <div class="d-flex align-items-center justify-content-between px-1">
                      <small class="text-secondary">Funções preferidas:</small>
                      <span class="role-indicator d-flex align-items-center gap-2 text-white">
                        ${r(e[o].getRoles())}
                      </span>
                    </div>
                  </section>

                  <ul class="player-info-box p-2 rounded-3 row g-2 list-unstyled mb-0 mx-0">
                    ${i(e[o])}
                  </ul>

                  <button
                    type="button"
                    data-id="${e[o].getRiotID()}"
                    class="btn-copy-id w-100 btn-danger btn-red fw-bold text-uppercase rounded-3 shadow"
                  >
                    <i class="bi bi-person-plus-fill me-2"></i>Copiar ID
                  </button>
                </article>
              </div>
              `;n(`#card-list`).append(a)}}O(),n(document).on(`click`,`.btn-copy-id`,async function(){let e=n(this),t=e.data(`id`);await navigator.clipboard.writeText(t),n.toast({heading:`Riot ID Copiado!`,text:`${t} pronto para colar no Valorant.`,icon:`success`,position:`bottom-right`,loaderBg:`#ffff`,hideAfter:2500}),e.html(`<i class="bi bi-check-lg me-2"></i>ID Copiado!`),setTimeout(()=>{e.html(`<i class="bi bi-person-plus-fill me-2"></i>Copiar ID`)},2e3)});let A=`<p class="d-flex align-items-baseline gap-2 mb-0">
                  <strong class="fs-3 lh-1 text-white">${l.filter(e=>{let t=m(e.getRank(),e.getSRank());return t>=S&&t<=C&&e.isAvailable()&&e.getATimes().some(e=>u.getATimes().includes(e))}).length}</strong>
                  <span class="small text-muted-custom">Jogadores disponíveis</span>
                </p>
                <span class="small text-secondary">Turnos ${u.getATimes().join(`, `)}</span>`;n(`#flt-disponivel`).append(A)});