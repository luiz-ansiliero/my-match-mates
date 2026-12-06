import $ from '../../service/jQueryGolbal';
import 'bootstrap';
import 'jquery-toast-plugin';
import 'jquery-toast-plugin/dist/jquery.toast.min.css';
import {
  User,
  type communication,
  type rankValorant,
  type rolesValorant,
  type subdivisionRank,
} from '../../model/types';
import { loadRanks, loadAgents } from '../../service/loadEvents';

const logado = localStorage.getItem('loggedUser');
if (!logado) {
  window.location.href = '../../index.html';
}
$(async function () {
  const ranksResponse = await loadRanks();
  const agentsResponse = await loadAgents();
  if (!ranksResponse) return;
  if (!agentsResponse) return;
  const agents = agentsResponse;
  const ranks = ranksResponse;

  if (!logado) return;
  let otherUsers: User[] = [];
  let usuario: User | undefined;
  try {
    const response = await fetch('http://localhost:3000/users');
    if (!response.ok) {
      throw new Error(`Erro HTTPS ${response.status}`);
    }
    let users: User[] = [];
    const cru = await response.json();
    for (const user of cru) {
      users.push(User.fromJSON(user));
    }
    usuario = users.find((user) => user.getUsername().toLowerCase() === logado.toLowerCase());
    if (!usuario) {
      localStorage.removeItem('loggedUser');
      alert('Erro de sessão, usuário inexistente');
      window.location.href = '../../index.html';
      return;
    }
    otherUsers = users.filter((user) => user.getUsername().toLowerCase() !== logado.toLowerCase());
  } catch (error) {
    console.log('não foi possível acessar o banco de dados', error);
    return;
  }
  //#region[#252]//
  $('.lobby-switch').on('click', async function () {
    if (!usuario) return;
    const novoStatus = !usuario.isAvailable();
    usuario.setAvailable(novoStatus);
    try {
      const response = await fetch(`http://localhost:3000/users/${usuario.getID()}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ available: novoStatus }),
      });
      if (!response.ok) {
        throw new Error(`Erro HTTP ${response.status}`);
      }
    } catch (error) {
      usuario.setAvailable(!novoStatus);
      console.error('Erro ao atualizar disponibilidade:', error);
    }
    atualizarUISwitch(usuario.isAvailable());
  });
  function atualizarUISwitch(disponivel: boolean) {
    $('.lobby-switch').attr('aria-checked', String(disponivel));
    if (!usuario) return;
    const perfil = `<img
              src="${agents.find((agent) => agent.displayName === usuario.getFAgent())?.displayIcon}"
              alt="Avatar"
              class="user-avatar rounded-3"
            />
            <figcaption class="d-flex flex-column lh-sm">
              <span class="user-name fw-bold text-white">${usuario.getUsername()}</span>
              <span class="user-status">${disponivel ? 'Online' : 'Offline'}</span>
              </figcaption>`;
    $('#miniperfil').empty().append(perfil);
  }
  atualizarUISwitch(usuario.isAvailable());

  //#endregion//

  //#region[#321]//
  const ORDEM_RANKS: rankValorant[] = [
    'FERRO',
    'BRONZE',
    'PRATA',
    'OURO',
    'PLATINA',
    'DIAMANTE',
    'ASCENDENTE',
    'IMORTAL',
    'RADIANTE',
  ];
  const ORDEM_SUBS: subdivisionRank[] = ['I', 'II', 'III'];

  function eloParaPontos(rank: rankValorant, sub: subdivisionRank): number {
    const idxRank = ORDEM_RANKS.indexOf(rank);
    if (rank === 'RADIANTE') return 24;
    const idxSub = ORDEM_SUBS.indexOf(sub);
    return idxRank * 3 + (idxSub === -1 ? 0 : idxSub);
  }
  const userSub = usuario.getSRank();
  const userRank = usuario.getRank();
  const indexOfRank: number = ORDEM_RANKS.indexOf(userRank);

  let rankMinimo: number;
  let rankMaximo: number;
  let subMinimo: subdivisionRank;
  let subMaximo: subdivisionRank;
  if (indexOfRank === 0) {
    rankMaximo = 1;
    rankMinimo = 0;
    subMinimo = 'I';
    subMaximo = userSub;
  } else if (indexOfRank === 7) {
    rankMinimo = 6;
    rankMaximo = 8;
    subMinimo = userSub;
    subMaximo = '';
  } else if (indexOfRank === 8) {
    rankMaximo = 8;
    rankMinimo = 7;
    subMinimo = 'I';
    subMaximo = '';
  } else {
    rankMinimo = indexOfRank - 1;
    rankMaximo = indexOfRank + 1;
    subMinimo = userSub;
    subMaximo = userSub;
  }
  const pontosMinimo = eloParaPontos(ORDEM_RANKS[rankMinimo], subMinimo);
  const pontosMaximo = eloParaPontos(ORDEM_RANKS[rankMaximo], subMaximo);
  const textoMinimo = `${ORDEM_RANKS[rankMinimo]} ${subMinimo}`.trim();
  const textoMaximo = `${ORDEM_RANKS[rankMaximo]} ${subMaximo}`.trim();
  const elorange = `<figure class="d-flex align-items-center gap-2 mb-0">
                    <span class="elo-icon-wrapper rounded-2">
                      <img src="${ranks.find((rank) => rank.divisionName === ORDEM_RANKS[rankMinimo])?.largeIcon}" alt="${ORDEM_RANKS[rankMinimo]}" />
                    </span>
                    <figcaption class="d-flex flex-column lh-1">
                      <strong class="small text-white">${textoMinimo}</strong>
                      <small class="text-muted-custom">Mínimo</small>
                    </figcaption>
                  </figure>  
                  <i class="bi bi-arrow-left-right text-muted-custom fs-6"></i>
                  <figure class="d-flex align-items-center gap-2 mb-0">
                    <span class="elo-icon-wrapper rounded-2">
                      <img src="${ranks.find((rank) => rank.divisionName === ORDEM_RANKS[rankMaximo])?.largeIcon}" alt="${ORDEM_RANKS[rankMaximo]}" />
                    </span>
                    <figcaption class="d-flex flex-column lh-1">
                      <strong class="small text-white">${textoMaximo}</strong>
                      <small class="text-muted-custom">Máximo</small>
                    </figcaption>
                  </figure>`;
  $('.elo-range-box').append(elorange);

  let load = 4;

  function getCompatibleCrias() {
    const rolesSelecionadas: rolesValorant[] = [];
    const rolesMarcadas = $("input[name='flt-roles']:checked");
    for (let i = 0; i < rolesMarcadas.length; i++) {
      const userInput = rolesMarcadas[i] as HTMLInputElement;
      rolesSelecionadas.push(userInput.value as rolesValorant);
    }

    const commsSelecionadas: communication[] = [];
    const commsMarcadas = $("input[name='flt-comms']:checked");
    for (let i = 0; i < commsMarcadas.length; i++) {
      const userInput = commsMarcadas[i] as HTMLInputElement;
      commsSelecionadas.push(userInput.value as communication);
    }

    const jogadoresFiltrados = otherUsers.filter((user) => {
      const idxOutro = eloParaPontos(user.getRank(), user.getSRank());
      const bateElo = idxOutro >= pontosMinimo && idxOutro <= pontosMaximo;

      const bateTurno = user.getATimes().some((turno) => usuario!.getATimes().includes(turno));

      const bateRole =
        rolesSelecionadas.length === 0 ||
        user.getRoles().some((role) => rolesSelecionadas.includes(role));

      const bateComm =
        commsSelecionadas.length === 0 ||
        user.getCommunication().some((comm) => commsSelecionadas.includes(comm));

      const estaVisivel = user.isAvailable();
      return estaVisivel && bateElo && bateTurno && bateRole && bateComm;
    });

    renderCards(jogadoresFiltrados);
    return jogadoresFiltrados;
  }

  $("input[name='flt-roles'], input[name='flt-comms']").on('change', function () {
    load = 4;
    getCompatibleCrias();
  });
  $('#btn-todas').on('click', () => {
    load = 4;
    $("input[name='flt-roles']").prop('checked', true);
    getCompatibleCrias();
  });
  $('#btn-limpar').on('click', () => {
    load = 4;
    $("input[name='flt-roles'], input[name='flt-comms']").prop('checked', false);
    getCompatibleCrias();
  });
  $('#load-more').on('click', function () {
    load += 4;
    getCompatibleCrias();
  });

  async function renderCards(jogadoresFiltrados: User[]) {
    $('#card-list').empty();

    function apndComms(comms: communication[]): string {
      let aux = '';
      for (const comm of comms) {
        if (comm === 'Chat') {
          aux += `<i class="bi bi-chat-dots-fill"></i>\n`;
        } else if (comm === 'Voip') {
          aux += `<i class="bi bi-mic-fill"></i>\n`;
        } else if (comm === 'Discord') {
          aux += `<i class="bi bi-discord"></i>\n`;
        }
      }
      return aux;
    }
    function apndRoles(roles: rolesValorant[]): string {
      let aux = '';
      for (const role of roles) {
        if (role === 'Duelista') {
          aux += `<img src="../../roles/duelista.webp" alt="duelista" />\n`;
        } else if (role === 'Sentinela') {
          aux += `<img src="../../roles/sentinela.webp" alt="sentinela" />\n`;
        } else if (role === 'Iniciador') {
          aux += `<img src="../../roles/iniciador.webp" alt="iniciador" />\n`;
        } else if (role === 'Controlador') {
          aux += `<img src="../../roles/controlador.webp" alt="controlador" />\n`;
        }
      }
      return aux;
    }
    function apndAgents(jogador: User): string {
      let aux = '';
      for (const agent of jogador.getQAgents()) {
        let classe = 'agent-pill';
        if (agent === jogador.getFAgent()) {
          classe += ' fav';
        } else if (jogador.getPAgents().includes(agent)) {
          classe += ' pref';
        }
        aux += `<li class="col-3"><span class="${classe}">${agent}</span></li>\n`;
      }
      return aux;
    }

    const limite = Math.min(load, jogadoresFiltrados.length);
    for (let i: number = 0; i < limite; i++) {
      const card = `<div class="col">
                <article class="player-card p-3 d-flex flex-column gap-3">
                  <header class="d-flex align-items-center justify-content-between">
                    <figure class="d-flex align-items-center gap-3 mb-0">
                      <img src="${agents.find((name) => name.displayName === jogadoresFiltrados[i].getFAgent())?.displayIcon}" alt="${jogadoresFiltrados[i].getFAgent()}" class="player-avatar" />
                      <figcaption>
                        <h3 class="fs-5 fw-bold text-white m-0">${jogadoresFiltrados[i].getUsername()}</h3>
                      </figcaption>
                    </figure>
                    <span class="player-rank-badge d-flex align-items-center gap-1">
                      <img src="${ranks.find((rank) => rank.divisionName === jogadoresFiltrados[i].getRank())?.largeIcon}" alt="${jogadoresFiltrados[i].getRank()}" width="18" height="18" />
                      <span>${jogadoresFiltrados[i].getRank()} ${jogadoresFiltrados[i].getSRank()}</span>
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
                        ${apndComms(jogadoresFiltrados[i].getCommunication())}
                      </span>
                    </div>

                    <div class="d-flex align-items-center justify-content-between px-1">
                      <small class="text-secondary">Funções preferidas:</small>
                      <span class="role-indicator d-flex align-items-center gap-2 text-white">
                        ${apndRoles(jogadoresFiltrados[i].getRoles())}
                      </span>
                    </div>
                  </section>

                  <ul class="player-info-box p-2 rounded-3 row g-2 list-unstyled mb-0 mx-0">
                    ${apndAgents(jogadoresFiltrados[i])}
                  </ul>

                  <button
                    type="button"
                    data-id="${jogadoresFiltrados[i].getRiotID()}"
                    class="btn-copy-id w-100 btn-danger btn-red fw-bold text-uppercase rounded-3 shadow"
                  >
                    <i class="bi bi-person-plus-fill me-2"></i>Copiar ID
                  </button>
                </article>
              </div>
              `;
      $('#card-list').append(card);
    }
  }
  getCompatibleCrias();
  //#endregion//
  //#region[#404]//
  $(document).on('click', '.btn-copy-id', async function () {
    const btn = $(this);
    const RiotID = btn.data('id') as string;

    await navigator.clipboard.writeText(RiotID);
    $.toast({
      heading: 'Riot ID Copiado!',
      text: `${RiotID} pronto para colar no Valorant.`,
      icon: 'success',
      position: 'bottom-right',
      loaderBg: '#ffff',
      hideAfter: 2500,
    });
    btn.html('<i class="bi bi-check-lg me-2"></i>ID Copiado!');
    setTimeout(() => {
      btn.html('<i class="bi bi-person-plus-fill me-2"></i>Copiar ID');
    }, 2000);
  });
  //#endregion//
  //#region[#123]//
  const qtdDisponiveis = otherUsers.filter((user) => {
    const pontosOutro = eloParaPontos(user.getRank(), user.getSRank());
    return (
      pontosOutro >= pontosMinimo &&
      pontosOutro <= pontosMaximo &&
      user.isAvailable() &&
      user.getATimes().some((turno) => usuario!.getATimes().includes(turno))
    );
  }).length;

  const fltdisponivel = `<p class="d-flex align-items-baseline gap-2 mb-0">
                  <strong class="fs-3 lh-1 text-white">${qtdDisponiveis}</strong>
                  <span class="small text-muted-custom">Jogadores disponíveis</span>
                </p>
                <span class="small text-secondary">Turnos ${usuario.getATimes().join(', ')}</span>`;
  $('#flt-disponivel').append(fltdisponivel);
  //#endregion//
});
