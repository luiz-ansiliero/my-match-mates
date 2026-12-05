import $ from 'jquery';
import 'bootstrap';
//#region[#820] Types//
import type {
  rankValorant,
  subdivisionRank,
  rolesValorant,
  agentsValorant,
  days,
  times,
  communication,
} from '../../model/types';
//#endregion//
//#region[#000] LoadEvents//
import {
  loadAgents,
  loadRanks,
  loadSelectedAgents,
  AgentsListLoad,
  rankListload,
} from '../../service/loadEvents';
import type { agents } from '../../service/loadEvents';
//#endregion//
//#region[#125] Validation//
import * as validation from '../../util/validation';
//#endregion//
interface user {
  username: string;
  password: string;
  riotID: string;
  rank: rankValorant;
  sRank: subdivisionRank;
  roles: rolesValorant[];
  qAgents: agentsValorant[];
  pAgents: agentsValorant[];
  fAgent: agentsValorant;
  aDays: days[];
  aTimes: times[];
  communication: communication[];
}

class User {
  private username: string = '';
  private password: string = '';
  private riotID: string = '';
  private rank: rankValorant = '';
  private sRank: subdivisionRank = '';
  private roles: rolesValorant[] = [];
  private qAgents: agentsValorant[] = [];
  private pAgents: agentsValorant[] = [];
  private fAgent: agentsValorant = '';
  private aDays: days[] = [];
  private aTimes: times[] = [];
  private communication: communication[] = [];

  public constructor(
    username: string,
    password: string,
    riotID: string,
    rank: rankValorant,
    sRank: subdivisionRank,
    roles: rolesValorant[],
    qAgents: agentsValorant[],
    pAgents: agentsValorant[],
    fAgent: agentsValorant,
    aDays: days[],
    aTimes: times[],
    communication: communication[],
  ) {
    this.username = username;
    this.password = password;
    this.riotID = riotID;
    this.rank = rank;
    this.sRank = sRank;
    for (let i: number = 0; i < roles.length; i++) {
      this.roles.push(roles[i] as rolesValorant);
    }
    for (let i: number = 0; i < qAgents.length; i++) {
      this.qAgents.push(qAgents[i] as agentsValorant);
    }
    for (let i: number = 0; i < pAgents.length; i++) {
      this.pAgents.push(pAgents[i] as agentsValorant);
    }
    this.fAgent = fAgent;
    for (let i: number = 0; i < aDays.length; i++) {
      this.aDays.push(aDays[i] as days);
    }
    for (let i: number = 0; i < aTimes.length; i++) {
      this.aTimes.push(aTimes[i] as times);
    }
    for (let i: number = 0; i < communication.length; i++) {
      this.communication.push(communication[i] as communication);
    }
  }

  public getUser(): string {
    return (
      this.username +
      '\n' +
      this.password +
      '\n' +
      this.riotID +
      '\n' +
      this.rank +
      ' ' +
      this.sRank +
      '\n' +
      this.roles +
      '\n' +
      this.qAgents.join(', ') +
      '\n' +
      this.pAgents.join(', ') +
      '\n' +
      this.fAgent +
      '\n' +
      this.aDays.join(', ') +
      '\n' +
      this.aTimes.join(', ') +
      '\n' +
      this.communication.join(', ')
    );
  }
}
let loadEventRanks: boolean = false;
let loadEventAgents: boolean = false;
$(function () {
  //#region[#000] mecanismo de reset//
  const formCadastro = $('#form-cadastro')[0] as HTMLFormElement;
  if (formCadastro) {
    formCadastro.reset();
  }
  $('#first, #second, #third, #fourth, #fifth, #cad-submit').prop('disabled', true);
  //#endregion//

  if (!loadEventRanks) {
    rankListload($('#ranklist')[0] as HTMLUListElement);
    loadEventRanks = true;
  }
  if (!loadEventAgents) {
    AgentsListLoad($('#cad-aAgents')[0] as HTMLUListElement);
    loadEventAgents = true;
  }

  let iTab: number = 1;
  $('.next').on('click', function () {
    iTab++;
    $(`#tab-${iTab}`).trigger('click');
    (document.activeElement as HTMLElement)?.blur();
  });
  $('.back').on('click', function () {
    iTab--;
    $(`#tab-${iTab}`).trigger('click');
    (document.activeElement as HTMLElement)?.blur();
  });

  //#region [rgba(231, 76, 60, 0.15)] Cadastro Passo 1 - Credenciais//
  function attButtonStep1(): void {
    const usernameInput: HTMLInputElement = $('#cad-username')[0] as HTMLInputElement;
    const passwordInput: HTMLInputElement = $('#cad-password')[0] as HTMLInputElement;

    if (usernameInput.validity.valid && passwordInput.validity.valid) {
      $('#first').prop('disabled', false);
    } else {
      $('#first').prop('disabled', true);
    }
  }

  $('#cad-username').on('input', async function () {
    const userInput: HTMLInputElement = $('#cad-username')[0] as HTMLInputElement;
    userInput.setCustomValidity('');
    async function isDisponivel(): Promise<boolean> {
      const response = await fetch(
        `http://localhost:3000/users?username=${userInput.value.trim().toLowerCase()}`,
      );
      const users = await response.json();

      return users.length === 0;
    }
    if (userInput.validity.valid) {
      $('.patrnvalid').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('.patrnvalid').find('.check-icon').text('✓').addClass('bg-primary');

      if (await isDisponivel()) {
        $('#isdisp').removeClass('text-secondary').addClass('fw-bold text-primary');
        $('#isdisp').find('.check-icon').text('✓').addClass('bg-primary');
        $('#cad-username').removeClass('bg-primary').addClass('bg-warning');
      } else {
        $('#isdisp').removeClass('text-primary fw-bold').addClass('text-secondary');
        $('#isdisp').find('.check-icon').text('✕').removeClass('bg-primary');
        $('#cad-username').removeClass('bg-warning').addClass('bg-primary');
        userInput.setCustomValidity('User already exists');
      }
    } else {
      $('#cad-username').removeClass('bg-warning').addClass('bg-primary');
      $('.patrnvalid').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('.patrnvalid').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#isdisp').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#isdisp').find('.check-icon').text('✕').removeClass('bg-primary');
    }
    attButtonStep1();
  });
  $('#cad-password').on('input', function () {
    const userInput: HTMLInputElement = $('#cad-password')[0] as HTMLInputElement;
    userInput.setCustomValidity('Não preenchido');

    if (validation.passVal1(userInput)) {
      $('#passVal1').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#passVal1').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('Senha não tem letras maiúsculas e minúsculas');
      $('#passVal1').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#passVal1').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
    }

    if (validation.passVal2(userInput)) {
      $('#passVal2').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#passVal2').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('Nome igual à senha');
      $('#passVal2').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#passVal2').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
    }

    if (validation.passVal3(userInput)) {
      $('#passVal3').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#passVal3').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('Senha não tem números');
      $('#passVal3').removeClass('text-primary fw-bold').addClass('text-secondarydisplayName');
      $('#passVal3').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
    }

    if (validation.passVal4(userInput)) {
      $('#passVal4').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#passVal4').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('Senha não tem caracteres especiais');
      $('#passVal4').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#passVal4').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
    }

    if (!validation.passVal0(userInput)) {
      userInput.setCustomValidity(
        'Senha não tem caracteres suficientes para cumprir todos os requisitos',
      );
    }
    if (
      validation.passVal1(userInput) &&
      validation.passVal2(userInput) &&
      validation.passVal3(userInput) &&
      validation.passVal4(userInput) &&
      validation.passVal0(userInput)
    ) {
      $('#cad-password').removeClass('bg-primary').addClass('bg-warning');
      userInput.setCustomValidity('');
    }
    attButtonStep1();
  });
  //#endregion//
  //#region [rgba(40, 12, 90, 0.15)] Cadastro Passo 2 - Riot ID//
  function attButtonStep2(isValid: boolean): void {
    $('#second').prop('disabled', !isValid);
  }
  $('#cad-riotid').on('input', function () {
    const userInput: HTMLInputElement = $('#cad-riotid')[0] as HTMLInputElement;
    userInput.setCustomValidity('');
    let sides: string[] = [];
    sides = userInput.value.split('#');

    if (validation.valRID1(sides)) {
      $('#valRID1').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#valRID1').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('ID não possuí um único "#"');
      $('#valRID1').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#valRID1').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
    }

    if (validation.valRID2(sides)) {
      $('#valRID2').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#valRID2').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('O nome de jogo não cumpre devidadmente os requisitos');
      $('#valRID2').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#valRID2').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
    }

    if (validation.valRID3(sides)) {
      $('#valRID3').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#valRID3').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('A tagline não cumpre devidamente os requisitos');
      $('#valRID3').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#valRID3').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
    }

    if (validation.valRID1(sides) && validation.valRID2(sides) && validation.valRID3(sides)) {
      $('#valRID0').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#valRID0').find('.check-icon').text('✓').addClass('bg-primary');
      $('#cad-riotid').removeClass('bg-primary').addClass('bg-warning');
    } else {
      $('#valRID0').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#valRID0').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
    }
    const isValid =
      validation.valRID1(sides) && validation.valRID2(sides) && validation.valRID3(sides);
    attButtonStep2(isValid);
  });
  //#endregion//
  //#region[rgba(241, 196, 15, 0.15)] Cadastro Passo 3 - Matchmaking e Funções//
  function attButtonStep3() {
    const rankInput = $("input[name='rank']")[0] as HTMLInputElement;
    const subInput = $("input[name='sub']")[0] as HTMLInputElement;
    const rolesInput = $("input[name='roles']:checked").length;

    if (rankInput.validity.valid && subInput.validity.valid && rolesInput >= 1) {
      $('#third').prop('disabled', false);
    } else {
      $('#third').prop('disabled', true);
    }
  }
  $(document).on('change', "input[name='rank']", function () {
    const userInput = $("input[name='rank']:checked")[0] as HTMLInputElement;
    if (userInput.value === 'RADIANTE') {
      $("input[name='sub']").prop('disabled', true).prop('required', false).prop('checked', false);
    } else {
      $("input[name='sub']").prop('required', true).prop('disabled', false);
    }
    attButtonStep3();
  });
  $("input[name='sub']").on('change', function () {
    attButtonStep3();
  });
  $("input[name='roles']").on('change', function () {
    let marked = $("input[name='roles']:checked").length;
    if (marked == 2) {
      $("input[name='roles']:not(:checked)").prop('disabled', true);
    } else {
      $("input[name='roles']:not(:checked)").prop('disabled', false);
    }
    attButtonStep3();
  });
  //#endregion//
  //#region[rgba(52, 73, 94, 0.15)] Cadastro Passo 4 e 5 - Seleção de Agentes//
  function attButtonStep4() {
    let userInput = $("input[name='aAgents']:checked").length;
    if (userInput >= 2) {
      $('#fourth').prop('disabled', false);
    } else {
      $('#fourth').prop('disabled', true);
    }
  }
  $(document).on('change', "input[name='aAgents']", function () {
    let userInput = $("input[name='aAgents']:checked").length;
    if (userInput === 8) {
      $("input[name='aAgents']:not(:checked)").prop('disabled', true);
    } else {
      $("input[name='aAgents']:not(:checked)").prop('disabled', false);
    }
    attButtonStep4();
  });
  const selectedAgents: agentsValorant[] = [];
  $('#fourth').on('click', async function () {
    let userAgentsInput = $("input[name='aAgents']:checked").length;
    const selectedInputs = $("input[name='aAgents']:checked");
    selectedAgents.length = 0;
    for (let i: number = 0; i < userAgentsInput; i++) {
      selectedAgents.push((selectedInputs[i] as HTMLInputElement).value as agentsValorant);
    }
    await loadSelectedAgents($('#cad-pAgents')[0] as HTMLUListElement, selectedAgents, 'p');
    await loadSelectedAgents($('#cad-fAgent')[0] as HTMLUListElement, selectedAgents, 'f');
  });
  //#endregion//
  //#region [rgba(255, 105, 180, 0.2)] Cadastro Passo 5 - Seleção de Agentes preferidos e agente favorito//
  function attButtonStep5() {
    const userpInput = $("input[name='pAgents']:checked").length;
    const userfInput = $("input[name='fAgent']:checked").length;

    if (userpInput <= 2 && userpInput >= 1 && userfInput === 1) {
      $('#fifty').prop('disabled', false);
    } else {
      $('#fifty').prop('disabled', true);
    }
  }
  $(document).on('change', "input[name='pAgents']", function () {
    const userInput = $("input[name='pAgents']:checked").length;
    if (userInput >= 2) {
      $("input[name='pAgents']:not(:checked)").prop('disabled', true);
    } else {
      $("input[name='pAgents']:not(:checked)").prop('disabled', false);
    }
    attButtonStep5();
  });

  $(document).on('change', "input[name='fAgent']", function () {
    const userInput = $("input[name='fAgent']:checked").length;
    if (userInput >= 1) {
      $("input[name='fAgent']:not(:checked)").prop('disabled', true);
    } else {
      $("input[name='fAgent']:not(:checked)").prop('disabled', false);
    }
    attButtonStep5();
  });

  //#endregion//
  //#region [rgba(0, 188, 212, 0.15)] Cadastro Passo 6 - Disponibilidade e Comunicação//
  function attButtonStep6(D: boolean, T: boolean, C: boolean) {
    if (D && T && C) {
      $('#cad-submit').prop('disabled', false);
    } else {
      $('#cad-submit').prop('disabled', true);
    }
  }
  ($("input[name='days']")[0] as HTMLInputElement).setCustomValidity('Marque ao menos um dia');
  ($("input[name='times']")[0] as HTMLInputElement).setCustomValidity('Marque ao menos um horário');
  ($("input[name='communication']")[0] as HTMLInputElement).setCustomValidity(
    'Marque ao menos um horário',
  );
  $(document).on(
    'change',
    "input[name='days'], input[name='times'], input[name='communication']",
    function () {
      const isDaysChecked = $("input[name='days']:checked").length >= 1;
      const isTimesChecked = $("input[name='times']:checked").length >= 1;
      const isCommunicationChecked = $("input[name='communication']:checked").length >= 1;

      if (isDaysChecked) {
        ($("input[name='days']")[0] as HTMLInputElement).setCustomValidity('');
      } else {
        ($("input[name='days']")[0] as HTMLInputElement).setCustomValidity(
          'Marque ao menos um dia',
        );
      }
      if (isTimesChecked) {
        ($("input[name='times']")[0] as HTMLInputElement).setCustomValidity('');
      } else {
        ($("input[name='times']")[0] as HTMLInputElement).setCustomValidity(
          'Marque ao menos um horário',
        );
      }
      if (isCommunicationChecked) {
        ($("input[name='communication']")[0] as HTMLInputElement).setCustomValidity('');
      } else {
        ($("input[name='communication']")[0] as HTMLInputElement).setCustomValidity(
          'Marque ao menos um meio de comunicação',
        );
      }
      const daysVal = ($("input[name='days']")[0] as HTMLInputElement).validity.valid;
      const timesVal = ($("input[name='times']")[0] as HTMLInputElement).validity.valid;
      const communicationVal = ($("input[name='communication']")[0] as HTMLInputElement).validity
        .valid;
      attButtonStep6(daysVal, timesVal, communicationVal);
    },
  );
  //#endregion//
  $('#form-cadastro').on('submit', async function (event: JQuery.SubmitEvent) {
    event.preventDefault();

    const USERNAME = String($('#cad-username').val());
    const PASSWORD = String($('#cad-password').val());
    const RIOTID = String($('#cad-riotid').val()).trim();
    const RANK = String($("input[name = 'rank']:checked").val()) as rankValorant;
    const SRANK =
      $('input[name=sub]:checked').length > 0
        ? (String($("input[name = 'sub']:checked").val()) as subdivisionRank)
        : '';
    let ROLES: rolesValorant[] = [];
    $("input[name = 'roles']:checked").each(function () {
      ROLES.push(String($(this).val()) as rolesValorant);
    });
    const AAGENTS: agentsValorant[] = [];
    $("input[name = 'aAgents']:checked").each(function () {
      AAGENTS.push(String($(this).val()) as agentsValorant);
    });
    const PAGENTS: agentsValorant[] = [];
    $("input[name = 'pAgents']:checked").each(function () {
      PAGENTS.push(String($(this).val()) as agentsValorant);
    });
    const FAGENT = String($("input[name='fAgent']:checked").val()) as agentsValorant;
    const DAYS: days[] = [];
    $("input[name = 'days']:checked").each(function () {
      DAYS.push(String($(this).val()) as days);
    });
    const TIMES: times[] = [];
    $("input[name = 'times']:checked").each(function () {
      TIMES.push(String($(this).val()) as times);
    });
    const COMMUNICATION: communication[] = [];
    $("input[name = 'communication']:checked").each(function () {
      COMMUNICATION.push(String($(this).val()) as communication);
    });

    const users = new User(
      USERNAME,
      PASSWORD,
      RIOTID,
      RANK,
      SRANK,
      ROLES,
      AAGENTS,
      PAGENTS,
      FAGENT,
      DAYS,
      TIMES,
      COMMUNICATION,
    );
    try {
      const response = await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(users),
      });
      if (!response.ok) {
        throw new Error(`Erro HTTP${response.status}`);
      }
      await response.json();
      window.location.href = '../../index.html';
    } catch (error) {
      console.log('Falha ao tentar salvar', error);
      alert('Não foi possível finalizar o cadastro');
    }
  });
});
