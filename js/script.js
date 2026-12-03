"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
class user {
    constructor(username, password, riotID, rank, sRank, roles, qAgents, pAgents, fAgent, aDays, aTimes, communication) {
        this.username = '';
        this.password = '';
        this.riotID = '';
        this.rank = '';
        this.sRank = '';
        this.roles = [];
        this.qAgents = [];
        this.pAgents = [];
        this.fAgent = '';
        this.aDays = [];
        this.aTimes = [];
        this.communication = [];
        this.username = username;
        this.password = password;
        this.riotID = riotID;
        this.rank = rank;
        this.sRank = sRank;
        for (let i = 0; i < roles.length; i++) {
            this.roles.push(roles[i]);
        }
        for (let i = 0; i < qAgents.length; i++) {
            this.qAgents.push(qAgents[i]);
        }
        for (let i = 0; i < pAgents.length; i++) {
            this.pAgents.push(pAgents[i]);
        }
        this.fAgent = fAgent;
        for (let i = 0; i < aDays.length; i++) {
            this.aDays.push(aDays[i]);
        }
        for (let i = 0; i < aTimes.length; i++) {
            this.aTimes.push(aTimes[i]);
        }
        for (let i = 0; i < communication.length; i++) {
            this.communication.push(communication[i]);
        }
    }
    getUser() {
        return (this.username +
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
            this.communication.join(', '));
    }
}
function loadRanks() {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        const raksDataAPI = localStorage.getItem('ranks');
        if (raksDataAPI !== null) {
            return JSON.parse(raksDataAPI);
        }
        const response = yield fetch(`https://valorant-api.com/v1/competitivetiers?language=pt-BR`);
        const ranksFromAPI = yield response.json();
        const tiers = (_a = ranksFromAPI.data[ranksFromAPI.data.length - 1]) === null || _a === void 0 ? void 0 : _a.tiers;
        const filtredRanks = [];
        if (!tiers)
            return null;
        for (let i = 3; i <= 27; i += 3) {
            filtredRanks.push(tiers[i]);
        }
        localStorage.setItem('ranks', JSON.stringify(filtredRanks));
        return filtredRanks;
    });
}
function loadAgents() {
    return __awaiter(this, void 0, void 0, function* () {
        const agentsDataAPI = localStorage.getItem('agents');
        if (agentsDataAPI !== null) {
            return JSON.parse(agentsDataAPI);
        }
        const response = yield fetch('ttps://valorant-api.com/v1/agents?language=pt-BR');
        const agentsFromAPI = yield response.json();
        let filtredAgents = [];
        for (let i = 0; agentsFromAPI.data.length; i++) {
            filtredAgents.push(agentsFromAPI.data[i]);
        }
        localStorage.setItem('agents', JSON.stringify(filtredAgents));
        return filtredAgents;
    });
}
//#endregion//
$(function () {
    let loadEventRanks = false;
    function ranklaod() {
        return __awaiter(this, void 0, void 0, function* () {
            const list = $('#ranklist')[0];
            const ranks = yield loadRanks();
            if (!ranks)
                return;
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
        });
    }
    let iTab = 1;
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
    function attButtonStep1() {
        const usernameInput = $('#cad-username')[0];
        const passwordInput = $('#cad-password')[0];
        if (usernameInput.validity.valid && passwordInput.validity.valid) {
            $('#first').prop('disabled', false);
        }
        else {
            $('#first').prop('disabled', true);
        }
    }
    $('#cad-username').on('input', function () {
        return __awaiter(this, void 0, void 0, function* () {
            const userInput = $('#cad-username')[0];
            userInput.setCustomValidity('');
            function isDisponivel() {
                return __awaiter(this, void 0, void 0, function* () {
                    const response = yield fetch(`http://localhost:3000/users?username=${userInput.value.trim().toLowerCase()}`);
                    const users = yield response.json();
                    return users.length === 0;
                });
            }
            if (userInput.validity.valid) {
                $('.patrnvalid').removeClass('text-secondary').addClass('fw-bold text-primary');
                $('.patrnvalid').find('.check-icon').text('✓').addClass('bg-primary');
                if (yield isDisponivel()) {
                    $('#isdisp').removeClass('text-secondary').addClass('fw-bold text-primary');
                    $('#isdisp').find('.check-icon').text('✓').addClass('bg-primary');
                    $('#cad-username').removeClass('bg-primary').addClass('bg-warning');
                }
                else {
                    $('#isdisp').removeClass('text-primary fw-bold').addClass('text-secondary');
                    $('#isdisp').find('.check-icon').text('✕').removeClass('bg-primary');
                    $('#cad-username').removeClass('bg-warning').addClass('bg-primary');
                    userInput.setCustomValidity('User already exists');
                }
            }
            else {
                $('#cad-username').removeClass('bg-warning').addClass('bg-primary');
                $('.patrnvalid').removeClass('text-primary fw-bold').addClass('text-secondary');
                $('.patrnvalid').find('.check-icon').text('✕').removeClass('bg-primary');
                $('#isdisp').removeClass('text-primary fw-bold').addClass('text-secondary');
                $('#isdisp').find('.check-icon').text('✕').removeClass('bg-primary');
            }
            attButtonStep1();
        });
    });
    $('#cad-password').on('input', function () {
        const userInput = $('#cad-password')[0];
        userInput.setCustomValidity('Não preenchido');
        function passVal1() {
            return /[a-z]/.test(userInput.value) && /[A-Z]/.test(userInput.value);
        }
        if (passVal1()) {
            $('#passVal1').removeClass('text-secondary').addClass('fw-bold text-primary');
            $('#passVal1').find('.check-icon').text('✓').addClass('bg-primary');
        }
        else {
            userInput.setCustomValidity('Senha não tem letras maiúsculas e minúsculas');
            $('#passVal1').removeClass('text-primary fw-bold').addClass('text-secondary');
            $('#passVal1').find('.check-icon').text('✕').removeClass('bg-primary');
            $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
        }
        function passVal2() {
            return (userInput.value !== '' &&
                userInput.value !== $('#cad-username')[0].value);
        }
        if (passVal2()) {
            $('#passVal2').removeClass('text-secondary').addClass('fw-bold text-primary');
            $('#passVal2').find('.check-icon').text('✓').addClass('bg-primary');
        }
        else {
            userInput.setCustomValidity('Nome igual à senha');
            $('#passVal2').removeClass('text-primary fw-bold').addClass('text-secondary');
            $('#passVal2').find('.check-icon').text('✕').removeClass('bg-primary');
            $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
        }
        function passVal3() {
            return /[0-9]/.test(userInput.value);
        }
        if (passVal3()) {
            $('#passVal3').removeClass('text-secondary').addClass('fw-bold text-primary');
            $('#passVal3').find('.check-icon').text('✓').addClass('bg-primary');
        }
        else {
            userInput.setCustomValidity('Senha não tem números');
            $('#passVal3').removeClass('text-primary fw-bold').addClass('text-secondary');
            $('#passVal3').find('.check-icon').text('✕').removeClass('bg-primary');
            $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
        }
        function passVal4() {
            return /[!@#$%&*,.]/.test(userInput.value);
        }
        if (passVal4()) {
            $('#passVal4').removeClass('text-secondary').addClass('fw-bold text-primary');
            $('#passVal4').find('.check-icon').text('✓').addClass('bg-primary');
        }
        else {
            userInput.setCustomValidity('Senha não tem caracteres especiais');
            $('#passVal4').removeClass('text-primary fw-bold').addClass('text-secondary');
            $('#passVal4').find('.check-icon').text('✕').removeClass('bg-primary');
            $('#cad-password').removeClass('bg-warning').addClass('bg-primary');
        }
        function passVal0() {
            return userInput.value.length >= 4;
        }
        if (!passVal0()) {
            userInput.setCustomValidity('Senha não tem caracteres suficientes para cumprir todos os requisitos');
        }
        if (passVal1() && passVal2() && passVal3() && passVal4() && passVal0()) {
            $('#cad-password').removeClass('bg-primary').addClass('bg-warning');
            userInput.setCustomValidity('');
        }
        attButtonStep1();
    });
    //#endregion//
    //#region [rgba(40, 12, 90, 0.15)] Cadastro Passo 2 - Riot ID//
    function attButtonStep2() {
        const riotIDInput = $('#cad-riotid')[0];
        if (riotIDInput.validity.valid) {
            $('#second').prop('disabled', false);
        }
        else {
            $('#second').prop('disabled', true);
        }
    }
    $('#cad-riotid').on('input', function () {
        const userInput = $('#cad-riotid')[0];
        userInput.setCustomValidity('');
        let sides = [];
        sides = userInput.value.split('#');
        function valRID1() {
            return /[#]/.test(userInput.value);
        }
        if (valRID1()) {
            $('#valRID1').removeClass('text-secondary').addClass('fw-bold text-primary');
            $('#valRID1').find('.check-icon').text('✓').addClass('bg-primary');
        }
        else {
            userInput.setCustomValidity('ID não possuí caractere "#"');
            $('#valRID1').removeClass('text-primary fw-bold').addClass('text-secondary');
            $('#valRID1').find('.check-icon').text('✕').removeClass('bg-primary');
            $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
        }
        function valRID2() {
            return (/^[a-zA-Z0-9]+$/.test(sides[0]) &&
                sides[0].length <= 16 &&
                sides[0].length >= 3);
        }
        if (valRID2()) {
            $('#valRID2').removeClass('text-secondary').addClass('fw-bold text-primary');
            $('#valRID2').find('.check-icon').text('✓').addClass('bg-primary');
        }
        else {
            userInput.setCustomValidity('O nome de jogo não cumpre devidadmente os requisitos');
            $('#valRID2').removeClass('text-primary fw-bold').addClass('text-secondary');
            $('#valRID2').find('.check-icon').text('✕').removeClass('bg-primary');
            $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
        }
        function valRID3() {
            return (/^[a-zA-Z0-9]+$/.test(sides[1]) &&
                sides[1].length <= 5 &&
                sides[1].length >= 3);
        }
        if (valRID3()) {
            $('#valRID3').removeClass('text-secondary').addClass('fw-bold text-primary');
            $('#valRID3').find('.check-icon').text('✓').addClass('bg-primary');
        }
        else {
            userInput.setCustomValidity('A tagline não cumpre devidamente os requisitos');
            $('#valRID3').removeClass('text-primary fw-bold').addClass('text-secondary');
            $('#valRID3').find('.check-icon').text('✕').removeClass('bg-primary');
            $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
        }
        if (valRID1() && valRID2() && valRID3()) {
            $('#valRID0').removeClass('text-secondary').addClass('fw-bold text-primary');
            $('#valRID0').find('.check-icon').text('✓').addClass('bg-primary');
            $('#cad-riotid').removeClass('bg-primary').addClass('bg-warning');
        }
        else {
            $('#valRID0').removeClass('text-primary fw-bold').addClass('text-secondary');
            $('#valRID0').find('.check-icon').text('✕').removeClass('bg-primary');
            $('#cad-riotid').removeClass('bg-warning').addClass('bg-primary');
        }
        attButtonStep2();
    });
    //#endregion//
    function attButtonStep3() {
        const rankInput = $("input[name='rank']")[0];
        const subInput = $("input[name='sub']")[0];
        const rolesInput = $("input[name='roles']")[0];
        if (rankInput.validity.valid && subInput.validity.valid && rolesInput.validity.valid) {
            $('#third').prop('disbled', false);
        }
        else {
            $('#third').prop('disbled', true);
        }
    }
    $("input[name='rank']").on('input', function () {
        const userInput = $("input[name='rank']:checked")[0];
        if (userInput.value === 'RADIANTE') {
            $("input[name='sub']").prop('disabled', true).prop('required', false);
        }
    });
    $('#form-cadastro').on('submit', function (event) {
        event.preventDefault();
        const USERNAME = String($('#cad-username').val());
        const PASSWORD = String($('#cad-password').val());
        const RIOTID = String($('#cad-riotid').val()).trim();
        const RANK = String($("input[name = 'rank']:checked").val());
        const SRANK = String($('input[name=sub]:checked').val());
        let ROLES = [];
        $("input[name = 'roles']:checked").each(function () {
            ROLES.push(String($(this).val()));
        });
        const QAGENTS = [];
        $("input[name = 'qAgents']:checked").each(function () {
            QAGENTS.push(String($(this).val()));
        });
        const PAGENTS = [];
        $("input[name = 'pAgents']:checked").each(function () {
            PAGENTS.push(String($(this).val()));
        });
        const FAGENT = String($("input[name='fAgent']:checked").val());
        const DAYS = [];
        $("input[name = 'days']:checked").each(function () {
            DAYS.push(String($(this).val()));
        });
        const TIMES = [];
        $("input[name = 'times']:checked").each(function () {
            TIMES.push(String($(this).val()));
        });
        const COMMUNICATION = [];
        $("input[name = 'communication']:checked").each(function () {
            COMMUNICATION.push(String($(this).val()));
        });
        const Users = new user(USERNAME, PASSWORD, RIOTID, RANK, SRANK, ROLES, QAGENTS, PAGENTS, FAGENT, DAYS, TIMES, COMMUNICATION);
    });
});
//# sourceMappingURL=script.js.map