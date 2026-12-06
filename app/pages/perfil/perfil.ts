//#region [rgba(74, 144, 226, 0.15)] Imports e Sessão
import $ from '../../service/jQueryGolbal';
import 'bootstrap';
import 'jquery-toast-plugin';
import 'jquery-toast-plugin/dist/jquery.toast.min.css';

import {
  User,
  type agentsValorant,
  type communication,
  type days,
  type rankValorant,
  type rolesValorant,
  type subdivisionRank,
  type times,
} from '../../model/types';
import {
  loadRanks,
  loadAgents,
  rankListload,
  AgentsListLoad,
  loadSelectedAgents,
} from '../../service/loadEvents';
import { valRID1, valRID2, valRID3 } from '../../util/validation';

const logado = localStorage.getItem('loggedUser');
if (!logado) {
  window.location.href = '../../index.html';
}
//#endregion

//#region [rgba(255, 193, 7, 0.15)] Validações e Utilitários
function validarRiotID(valor: string): string | null {
  const sides = valor.trim().split('#');
  if (!valRID1(sides)) return 'O Riot ID deve conter exatamente um "#" (ex: Nome#BR1).';
  if (!valRID2(sides)) return 'O nome do Riot ID deve ter entre 3 e 16 caracteres alfanuméricos.';
  if (!valRID3(sides)) return 'A tag do Riot ID deve ter entre 3 e 5 caracteres alfanuméricos.';
  return null;
}

function validarPerfil(): string[] {
  const erros: string[] = [];

  const erroRiot = validarRiotID(String($('#perfil-riotid').val() || ''));
  if (erroRiot) erros.push(erroRiot);

  const rank = String($('input[name="rank"]:checked').val() || '').toUpperCase();
  const sRank = String($('input[name="sRank"]:checked').val() || '');
  if (!rank) {
    erros.push('Selecione o seu elo atual.');
  } else if (rank !== 'RADIANTE' && !sRank) {
    erros.push('Selecione a divisão do seu elo (I, II ou III).');
  }

  const rolesCount = $('input[name="roles"]:checked').length;
  if (rolesCount < 1 || rolesCount > 2) {
    erros.push('Selecione entre 1 e 2 funções preferidas.');
  }

  const aptosCount = $('#modal-agentes-aptos input:checked').length;
  if (aptosCount < 1 || aptosCount > 8) {
    erros.push('Selecione entre 1 e 8 agentes aptos.');
  }

  if ($('input[name="aTimes"]:checked').length < 1) {
    erros.push('Selecione pelo menos uma faixa horária.');
  }
  if ($('input[name="aDays"]:checked').length < 1) {
    erros.push('Selecione pelo menos um dia ativo na semana.');
  }
  if ($('input[name="communication"]:checked').length < 1) {
    erros.push('Selecione pelo menos uma forma de comunicação.');
  }

  return erros;
}

function marcarMultiplos(selector: string, valores: string[]) {
  const lista = valores.map((valor) => valor.toUpperCase());
  $(selector)
    .filter((_, el) => lista.includes(String($(el).val()).toUpperCase()))
    .prop('checked', true);
}
//#endregion

//#region [rgba(233, 30, 99, 0.15)] Inicialização e Carregamento
$(async function () {
  if (!logado) return;

  const [ranksResponse, agentsResponse] = await Promise.all([loadRanks(), loadAgents()]);
  if (!ranksResponse || !agentsResponse) return;
  const agents = agentsResponse;

  let usuario: User | undefined;
  try {
    const response = await fetch('http://localhost:3000/users');
    if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);

    const cru = await response.json();
    const users: User[] = cru.map((u: any) => User.fromJSON(u));

    usuario = users.find((user) => user.getUsername().toLowerCase() === logado.toLowerCase());
    if (!usuario) {
      localStorage.removeItem('loggedUser');
      alert('Erro de sessão, usuário inexistente');
      window.location.href = '../../index.html';
      return;
    }
  } catch (error) {
    console.log('Não foi possível acessar o banco de dados', error);
    return;
  }

  const avatarUrl =
    agents.find((agent) => agent.displayName === usuario.getFAgent())?.displayIcon ?? '';
  $('#miniperfil').empty().append(`
      <img src="${avatarUrl}" alt="Avatar" class="user-avatar rounded-3" />
      <figcaption class="d-flex flex-column lh-sm">
        <span class="user-name fw-bold text-white">${usuario.getUsername()}</span>
        <span class="user-status">${usuario.isAvailable() ? 'Online' : 'Offline'}</span>
      </figcaption>
    `);

  await rankListload($('#perfil-ranks')[0] as HTMLUListElement);
  await AgentsListLoad($('#modal-agentes-aptos')[0] as HTMLUListElement);
  await loadSelectedAgents($('#perfil-agentes')[0] as HTMLUListElement, usuario.getQAgents(), 'p');
  //#endregion

  //#region [rgba(76, 175, 80, 0.15)] Preenchimento dos Inputs
  $('#perfil-riotid').val(usuario.getRiotID());

  const userRank = usuario.getRank().toUpperCase();
  $('input[name="rank"]')
    .filter((_, el) => String($(el).val()).toUpperCase() === userRank)
    .prop('checked', true);

  $('.pos-rank').text(userRank.charAt(0) + userRank.slice(1).toLowerCase());

  if (userRank === 'RADIANTE') {
    $('input[name="sRank"]').prop('checked', false).prop('disabled', true);
  } else {
    const userSRank = String(usuario.getSRank()).toUpperCase();
    $('input[name="sRank"]')
      .prop('disabled', false)
      .filter((_, el) => String($(el).val()).toUpperCase() === userSRank)
      .prop('checked', true);
  }

  marcarMultiplos('input[name="roles"]', usuario.getRoles());
  marcarMultiplos('input[name="aTimes"]', usuario.getATimes());
  marcarMultiplos('input[name="aDays"]', usuario.getADays());
  marcarMultiplos('input[name="communication"]', usuario.getCommunication());
  marcarMultiplos('#modal-agentes-aptos input', usuario.getQAgents());

  //#endregion

  //#region [rgba(156, 39, 176, 0.15)] Eventos e Submit
  $('#perfil-riotid').on('input', function () {
    const erro = validarRiotID(String($(this).val() || ''));
    $('.riot-id-input-group').toggleClass('border-danger', Boolean(erro));
  });

  $('#btn-copiar-riotid').on('click', async function () {
    const riotId = String($('#perfil-riotid').val() || '').trim();
    await navigator.clipboard.writeText(riotId);
    $.toast({
      heading: 'Copiado!',
      text: `Riot ID ${riotId} copiado.`,
      icon: 'success',
      position: 'bottom-right',
      hideAfter: 2000,
    });
  });

  $(document).on('change', 'input[name="rank"]', function () {
    const elo = String($(this).val()).toUpperCase();
    $('.pos-rank').text(elo.charAt(0) + elo.slice(1).toLowerCase());

    if (elo === 'RADIANTE') {
      $('input[name="sRank"]').prop('checked', false).prop('disabled', true);
    } else {
      $('input[name="sRank"]').prop('disabled', false);
      if ($('input[name="sRank"]:checked').length === 0) {
        $('input[name="sRank"]').first().prop('checked', true);
      }
    }
  });

  $('input[name="roles"]').on('change', function () {
    if ($('input[name="roles"]:checked').length > 2) {
      $(this).prop('checked', false);
      $.toast({
        heading: 'Limite atingido',
        text: 'Você pode escolher no máximo 2 funções.',
        icon: 'warning',
        position: 'bottom-right',
        hideAfter: 2500,
      });
    }
  });

  $(document).on('change', '#modal-agentes-aptos input[type="checkbox"]', function () {
    if ($('#modal-agentes-aptos input:checked').length > 8) {
      $(this).prop('checked', false);
      $.toast({
        heading: 'Limite atingido',
        text: 'Você pode selecionar no máximo 8 agentes aptos.',
        icon: 'warning',
        position: 'bottom-right',
        hideAfter: 2500,
      });
    }
  });

  $('#btn-confirmar-agentes').on('click', async function () {
    const selecionados: agentsValorant[] = [];
    const marcados = $('#modal-agentes-aptos input:checked');
    for (let i: number = 0; i < marcados.length; i++) {
      selecionados.push($(marcados[i]).val() as agentsValorant);
    }

    await loadSelectedAgents($('#perfil-agentes')[0] as HTMLUListElement, selecionados, 'p');
    marcarAgentesPerfil();
  });

  $('#edit-perfil').on('submit', async function (e) {
    e.preventDefault();
    if (!usuario || !usuario.getID()) return;

    const erros = validarPerfil();
    if (erros.length > 0) {
      $.toast({
        heading: 'Verifique os campos',
        text: erros.join('<br>'),
        icon: 'error',
        position: 'bottom-right',
        hideAfter: 4500,
      });
      return;
    }

    const novoRank = String(
      $('input[name="rank"]:checked').val() || '',
    ).toUpperCase() as rankValorant;
    const novoSRank =
      novoRank === 'RADIANTE'
        ? ''
        : (String($('input[name="sRank"]:checked').val() || '') as subdivisionRank);

    const payload = {
      riotID: String($('#perfil-riotid').val() || '').trim(),
      rank: novoRank,
      sRank: novoSRank,
      roles: $('input[name="roles"]:checked')
        .map((_, el) => $(el).val() as rolesValorant)
        .get(),
      aTimes: $('input[name="aTimes"]:checked')
        .map((_, el) => $(el).val() as times)
        .get(),
      aDays: $('input[name="aDays"]:checked')
        .map((_, el) => $(el).val() as days)
        .get(),
      communication: $('input[name="communication"]:checked')
        .map((_, el) => $(el).val() as communication)
        .get(),
      qAgents: $('#modal-agentes-aptos input:checked')
        .map((_, el) => $(el).val() as string)
        .get(),
      pAgents: $('#perfil-agentes input:checked')
        .filter((_, el) => String($(el).val()) !== favoritoAtual)
        .map((_, el) => $(el).val() as string)
        .get(),
      fAgent: favoritoAtual,
    };

    try {
      const response = await fetch(`http://localhost:3000/users/${usuario.getID()}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);

      $.toast({
        heading: 'Perfil salvo!',
        text: 'Suas alterações foram atualizadas com sucesso.',
        icon: 'success',
        position: 'bottom-right',
        loaderBg: '#ff4655',
        hideAfter: 2500,
      });
    } catch (error) {
      console.log('Erro ao salvar perfil:', error);
      $.toast({
        heading: 'Erro ao salvar',
        text: 'Não foi possível atualizar seu perfil.',
        icon: 'error',
        position: 'bottom-right',
        hideAfter: 3000,
      });
    }
  });
  let favoritoAtual: string = usuario.getFAgent();

  $(document).on('click', '#perfil-agentes label', function (e) {
    e.preventDefault();

    const $input = $(`#${$(this).attr('for')}`);
    const $card = $(this).find('.agent-card-item');
    const agente = String($input.val());

    if ($card.hasClass('is-favorito')) {
      $card.removeClass('is-favorito');
      $input.prop('checked', false);
      favoritoAtual = '';
    } else if ($input.is(':checked')) {
      $('#perfil-agentes .agent-card-item').removeClass('is-favorito');
      $card.addClass('is-favorito');
      favoritoAtual = agente;
    } else {
      const prefCount = $('#perfil-agentes input:checked').not(
        (_, el) => $(el).val() === favoritoAtual,
      ).length;
      if (prefCount >= 2) {
        $.toast({
          heading: 'Limite atingido',
          text: 'Você pode escolher no máximo 2 agentes preferidos.',
          icon: 'warning',
          position: 'bottom-right',
          hideAfter: 2500,
        });
        return;
      }
      $input.prop('checked', true);
    }
  });
  function marcarAgentesPerfil() {
    if (!usuario) return;
    marcarMultiplos('#perfil-agentes input', usuario.getPAgents());

    const fAgent = usuario.getFAgent().toUpperCase();
    $('#perfil-agentes input')
      .filter((_, el) => String($(el).val()).toUpperCase() === fAgent)
      .prop('checked', true)
      .next('label')
      .find('.agent-card-item')
      .addClass('is-favorito');
  }

  marcarAgentesPerfil();
});
//#endregion
