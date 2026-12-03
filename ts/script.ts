type rankValorant =
  | ''
  | 'Ferro'
  | 'Bronze'
  | 'Prata'
  | 'Ouro'
  | 'Platina'
  | 'Diamante'
  | 'Ascendente'
  | 'Imortal'
  | 'Radiante';
type subdivisionRank = '' | 'I' | 'II' | 'III';
type rolesValorant = '' | 'Iniciador' | 'Duelista' | 'Sentinela' | 'Controlador';
type agentsValorant =
  | ''
  | 'Jett'
  | 'Phoenix'
  | 'Reyna'
  | 'Raze'
  | 'Yoru'
  | 'Neon'
  | 'Iso'
  | 'Waylay'
  | 'Sova'
  | 'Breach'
  | 'Skye'
  | 'KAY/O'
  | 'Fade'
  | 'Gekko'
  | 'Tejo'
  | 'Brimstone'
  | 'Omen'
  | 'Viper'
  | 'Astra'
  | 'Harbor'
  | 'Clove'
  | 'Miks'
  | 'Sage'
  | 'Cypher'
  | 'Killjoy'
  | 'Chamber'
  | 'Deadlock'
  | 'Vyse'
  | 'Veto'
  | 'Hush';
type days = '' | 'Seg' | 'Ter' | 'Qua' | 'Qui' | 'Sex' | 'Sab' | 'Dom';
type times = '' | 'Man' | 'Tar' | 'Noi' | 'Mad';
type communication = '' | 'Discord' | 'Voip' | 'Chat';

interface User {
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

type UsersDictionary = {
  [username: string]: user;
};
class user {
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
//#region[#000] LoadEvents//
interface tiers {
  tier: number;
  divisionName: string;
  largeIcon: string | null;
}
interface APIlistRank {
  status: number;
  data: {
    tiers: tiers[];
  }[];
}
async function loadRanks(): Promise<tiers[] | null> {
  const raksDataAPI = localStorage.getItem('ranks');
  if (raksDataAPI !== null) {
    return JSON.parse(raksDataAPI);
  }

  const response = await fetch(`https://valorant-api.com/v1/competitivetiers?language=pt-BR`);
  const ranksFromAPI: APIlistRank = await response.json();
  const tiers = ranksFromAPI.data[ranksFromAPI.data.length - 1]?.tiers;
  const filtredRanks: tiers[] = [];
  if (!tiers) return null;
  for (let i: number = 3; i <= 27; i += 3) {
    filtredRanks.push(tiers[i] as tiers);
  }
  localStorage.setItem('ranks', JSON.stringify(filtredRanks));
  return filtredRanks;
}
interface agents {
  displayName: string;
  displayIcon: string | null;
}

async function loadAgents() {
  const agentsDataAPI = localStorage.getItem('agents');
  if (agentsDataAPI !== null) {
    return JSON.parse(agentsDataAPI);
  }
  const response = await fetch('ttps://valorant-api.com/v1/agents?language=pt-BR');
  const agentsFromAPI = await response.json();
  let filtredAgents: agents[] = [];
  for (let i: number = 0; agentsFromAPI.data.length; i++) {
    filtredAgents.push(agentsFromAPI.data[i]);
  }
  localStorage.setItem('agents', JSON.stringify(filtredAgents));
  return filtredAgents;
}
//#endregion//
$(function () {
  let loadEventRanks: boolean = false;
  async function ranklaod() {
    const list: HTMLUListElement = $('#ranklist')[0] as HTMLUListElement;
    const ranks = await loadRanks();
    if (!ranks) return;
    for (const rank of ranks) {
      const append = `<li class="col">
                            <input type="radio" name="rank" class="d-none" id="${rank.divisionName.toLowerCase()}" value="${rank.divisionName}" required/>
                            <label for="${rank.divisionName.toLowerCase()}" class="w-100 mb-0">
                              <figure class="rank-card-item mb-0">
                                <img src="${rank.largeIcon}" alt="${rank.divisionName.toLowerCase()}" />
                                <figcaption class="rank-name">${rank.divisionName}</figcaption>
                              </figure>
                            </label>
                          </li>`;
      $(list).append(append);
    }
    loadEventRanks = true;
  }
  let iTab: number = 1;
  $('.next').on('click', function () {
    iTab++;
    $(`#tab-${iTab}`).trigger('click');
    if (iTab === 3 && !loadEventRanks) {
      ranklaod();
    }
  });
  $('.back').on('click', function () {
    iTab--;
    $(`#tab-${iTab}`).trigger('click');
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

    function passVal1(): boolean {
      return (/[a-z]/ as RegExp).test(userInput.value) && (/[A-Z]/ as RegExp).test(userInput.value);
    }
    if (passVal1()) {
      $('#passVal1').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#passVal1').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('Senha não tem letras maiúsculas e minúsculas');
      $('#passVal1').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#passVal1').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
    }

    function passVal2(): boolean {
      return (
        userInput.value !== '' &&
        userInput.value !== ($('#cad-username')[0] as HTMLInputElement).value
      );
    }
    if (passVal2()) {
      $('#passVal2').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#passVal2').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('Nome igual à senha');
      $('#passVal2').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#passVal2').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
    }
    function passVal3(): boolean {
      return (/[0-9]/ as RegExp).test(userInput.value);
    }
    if (passVal3()) {
      $('#passVal3').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#passVal3').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('Senha não tem números');
      $('#passVal3').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#passVal3').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
    }
    function passVal4(): boolean {
      return (/[!@#$%&*,.]/ as RegExp).test(userInput.value);
    }
    if (passVal4()) {
      $('#passVal4').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#passVal4').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('Senha não tem caracteres especiais');
      $('#passVal4').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#passVal4').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
    }

    function passVal0(): boolean {
      return userInput.value.length >= 4;
    }
    if (!passVal0()) {
      userInput.setCustomValidity(
        'Senha não tem caracteres suficientes para cumprir todos os requisitos',
      );
    }
    if (passVal1() && passVal2() && passVal3() && passVal4() && passVal0()) {
      $('#cad-password').removeClass('bg-primary').addClass('bg-warning');
      userInput.setCustomValidity('');
    }
    attButtonStep1();
  });
  //#endregion//
  //#region [rgba(40, 12, 90, 0.15)] Cadastro Passo 2 - Riot ID//
  function attButtonStep2(): void {
    const riotIDInput: HTMLInputElement = $('#cad-riotid')[0] as HTMLInputElement;

    if (riotIDInput.validity.valid) {
      $('#second').prop('disabled', false);
    } else {
      $('#second').prop('disabled', true);
    }
  }
  $('#cad-riotid').on('input', function () {
    const userInput: HTMLInputElement = $('#cad-riotid')[0] as HTMLInputElement;
    userInput.setCustomValidity('');
    let sides: string[] = [];
    sides = userInput.value.split('#');

    function valRID1(): boolean {
      return (/[#]/ as RegExp).test(userInput.value);
    }
    if (valRID1()) {
      $('#valRID1').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#valRID1').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('ID não possuí caractere "#"');
      $('#valRID1').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#valRID1').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
    }

    function valRID2(): boolean {
      return (
        (/^[a-zA-Z0-9]+$/ as RegExp).test(sides[0] as string) &&
        (sides[0] as string).length <= 16 &&
        (sides[0] as string).length >= 3
      );
    }
    if (valRID2()) {
      $('#valRID2').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#valRID2').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('O nome de jogo não cumpre devidadmente os requisitos');
      $('#valRID2').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#valRID2').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
    }

    function valRID3(): boolean {
      return (
        (/^[a-zA-Z0-9]+$/ as RegExp).test(sides[1] as string) &&
        (sides[1] as string).length <= 5 &&
        (sides[1] as string).length >= 3
      );
    }
    if (valRID3()) {
      $('#valRID3').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#valRID3').find('.check-icon').text('✓').addClass('bg-primary');
    } else {
      userInput.setCustomValidity('A tagline não cumpre devidamente os requisitos');
      $('#valRID3').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#valRID3').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
    }

    if (valRID1() && valRID2() && valRID3()) {
      $('#valRID0').removeClass('text-secondary').addClass('fw-bold text-primary');
      $('#valRID0').find('.check-icon').text('✓').addClass('bg-primary');
      $('#cad-riotid').removeClass('bg-primary').addClass('bg-warning');
    } else {
      $('#valRID0').removeClass('text-primary fw-bold').addClass('text-secondary');
      $('#valRID0').find('.check-icon').text('✕').removeClass('bg-primary');
      $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
    }
    attButtonStep2();
  });
  //#endregion//
  function attButtonStep3() {
    const rankInput = $("input[name='rank']")[0] as HTMLInputElement;
    const subInput = $("input[name='sub']")[0] as HTMLInputElement;
    const rolesInput = $("input[name='roles']")[0] as HTMLInputElement;

    if (rankInput.validity.valid && subInput.validity.valid && rolesInput.validity.valid) {
      $('#third').prop('disbled', false);
    } else {
      $('#third').prop('disbled', true);
    }
  }
  $("input[name='rank']").on('input', function () {
    const userInput = $("input[name='rank']:checked")[0] as HTMLInputElement;
    if (userInput.value === 'RADIANTE') {
      $("input[name='sub']").prop('disabled', true).prop('required', false);
    }
  });

  $('#form-cadastro').on('submit', function (event: JQuery.SubmitEvent) {
    event.preventDefault();

    const USERNAME = String($('#cad-username').val());
    const PASSWORD = String($('#cad-password').val());
    const RIOTID = String($('#cad-riotid').val()).trim();
    const RANK = String($("input[name = 'rank']:checked").val()) as rankValorant;
    const SRANK = String($('input[name=sub]:checked').val()) as subdivisionRank;
    let ROLES: rolesValorant[] = [];
    $("input[name = 'roles']:checked").each(function () {
      ROLES.push(String($(this).val()) as rolesValorant);
    });
    const QAGENTS: agentsValorant[] = [];
    $("input[name = 'qAgents']:checked").each(function () {
      QAGENTS.push(String($(this).val()) as agentsValorant);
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

    const Users = new user(
      USERNAME,
      PASSWORD,
      RIOTID,
      RANK,
      SRANK,
      ROLES,
      QAGENTS,
      PAGENTS,
      FAGENT,
      DAYS,
      TIMES,
      COMMUNICATION,
    );
  });
});
