"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // ts/loadEvents.ts
  function loadRanks() {
    return __async(this, null, function* () {
      var _a;
      const raksDataAPI = localStorage.getItem("ranks");
      if (raksDataAPI !== null) {
        return JSON.parse(raksDataAPI);
      }
      const response = yield fetch(`https://valorant-api.com/v1/competitivetiers?language=pt-BR`);
      const ranksFromAPI = yield response.json();
      const tiers = (_a = ranksFromAPI.data[ranksFromAPI.data.length - 1]) == null ? void 0 : _a.tiers;
      const filtredRanks = [];
      if (!tiers) return null;
      for (let i = 3; i <= 27; i += 3) {
        filtredRanks.push(tiers[i]);
      }
      localStorage.setItem("ranks", JSON.stringify(filtredRanks));
      return filtredRanks;
    });
  }
  function loadAgents() {
    return __async(this, null, function* () {
      const agentsDataAPI = localStorage.getItem("agents");
      if (agentsDataAPI !== null) {
        return JSON.parse(agentsDataAPI);
      }
      const response = yield fetch(
        "https://valorant-api.com/v1/agents?language=pt-BR&isPlayableCharacter=true"
      );
      const agentsFromAPI = yield response.json();
      let filtredAgents = [];
      for (let i = 0; i < agentsFromAPI.data.length; i++) {
        filtredAgents.push(agentsFromAPI.data[i]);
      }
      localStorage.setItem("agents", JSON.stringify(filtredAgents));
      return filtredAgents;
    });
  }
  function AgentsListLoad(ul) {
    return __async(this, null, function* () {
      const list = ul;
      $(list).empty();
      const agents = yield loadAgents();
      if (!agents) return;
      for (const agent of agents) {
        const append = `<li class="col">
                        <input
                          type="checkbox"
                          name="aAgents"
                          id="a${agent.displayName.toUpperCase().replace("/", "")}"
                          value="${agent.displayName}"
                          class="d-none"
                        />
                        <label for="a${agent.displayName.toUpperCase().replace("/", "")}" class="w-100 mb-0">
                          <figure class="agent-card-item mb-0">
                            <span class="agent-check-badge"></span>
                            <img class="agent-avatar" src="${agent.displayIcon}" alt="${agent.displayName}" />
                            <figcaption class="agent-name">${agent.displayName}</figcaption>
                            <span class="agent-role">${agent.role.displayName}</span>
                          </figure>
                        </label>
                      </li>`;
        $(list).append(append);
      }
    });
  }
  function rankListload(ul) {
    return __async(this, null, function* () {
      const list = ul;
      $(list).empty();
      const ranks = yield loadRanks();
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
    });
  }
  function loadSelectedAgents(ul, selectedAgents, n) {
    return __async(this, null, function* () {
      let name = "";
      if (n === "p") {
        name = "pAgents";
      } else {
        name = "fAgent";
      }
      const agentsFromAPI = yield loadAgents();
      if (!agentsFromAPI) return;
      $(ul).empty();
      let agents = [];
      for (let i = 0; i < selectedAgents.length; i++) {
        const foundAgent = agentsFromAPI == null ? void 0 : agentsFromAPI.find(
          (agent) => agent.displayName === selectedAgents[i]
        );
        if (foundAgent) {
          agents.push(foundAgent);
        }
      }
      for (const agent of agents) {
        const append = `<li class="col">
                      <input type="checkbox" name="${name}" id="${n}${agent.displayName.toUpperCase().replace("/", "")}" value="${agent.displayName}" class="d-none" />
                      <label for="${n}${agent.displayName.toUpperCase().replace("/", "")}" class="w-100 mb-0">
                        <figure class="agent-card-item mb-0">
                          <span class="agent-check-badge"></span>
                          <img class="agent-avatar" src="${agent.displayIcon}" alt="${agent.displayName}" />
                          <figcaption class="agent-name">${agent.displayName}</figcaption>
                        </figure>
                      </label>
                    </li>`;
        $(ul).append(append);
      }
    });
  }
  var init_loadEvents = __esm({
    "ts/loadEvents.ts"() {
      "use strict";
    }
  });

  // ts/validation.ts
  function passVal0(userInput) {
    return userInput.value.length >= 4;
  }
  function passVal1(userInput) {
    return /[a-z]/.test(userInput.value) && /[A-Z]/.test(userInput.value);
  }
  function passVal2(userInput) {
    return userInput.value !== "" && userInput.value !== $("#cad-username")[0].value;
  }
  function passVal3(userInput) {
    return /[0-9]/.test(userInput.value);
  }
  function passVal4(userInput) {
    return /[!@#$%&*,.]/.test(userInput.value);
  }
  function valRID1(sides) {
    return sides.length === 2;
  }
  function valRID2(sides) {
    var _a;
    const gameName = (_a = sides[0]) != null ? _a : "";
    return /^[a-zA-Z0-9]+$/.test(sides[0]) && gameName.length <= 16 && gameName.length >= 3;
  }
  function valRID3(sides) {
    var _a;
    const tagLine = (_a = sides[1]) != null ? _a : "";
    return /^[a-zA-Z0-9]+$/.test(sides[1]) && tagLine.length <= 5 && tagLine.length >= 3;
  }
  var init_validation = __esm({
    "ts/validation.ts"() {
      "use strict";
    }
  });

  // ts/script.ts
  var require_script = __commonJS({
    "ts/script.ts"() {
      init_loadEvents();
      init_validation();
      var User = class {
        constructor(username, password, riotID, rank, sRank, roles, qAgents, pAgents, fAgent, aDays, aTimes, communication) {
          this.username = "";
          this.password = "";
          this.riotID = "";
          this.rank = "";
          this.sRank = "";
          this.roles = [];
          this.qAgents = [];
          this.pAgents = [];
          this.fAgent = "";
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
          return this.username + "\n" + this.password + "\n" + this.riotID + "\n" + this.rank + " " + this.sRank + "\n" + this.roles + "\n" + this.qAgents.join(", ") + "\n" + this.pAgents.join(", ") + "\n" + this.fAgent + "\n" + this.aDays.join(", ") + "\n" + this.aTimes.join(", ") + "\n" + this.communication.join(", ");
        }
      };
      var loadEventRanks = false;
      var loadEventAgents = false;
      $(function() {
        if (!loadEventRanks) {
          rankListload($("#ranklist")[0]);
          loadEventRanks = true;
        }
        if (!loadEventAgents) {
          AgentsListLoad($("#cad-aAgents")[0]);
          loadEventAgents = true;
        }
        let iTab = 1;
        $(".next").on("click", function() {
          iTab++;
          $(`#tab-${iTab}`).trigger("click");
        });
        $(".back").on("click", function() {
          iTab--;
          $(`#tab-${iTab}`).trigger("click");
        });
        function attButtonStep1() {
          const usernameInput = $("#cad-username")[0];
          const passwordInput = $("#cad-password")[0];
          if (usernameInput.validity.valid && passwordInput.validity.valid) {
            $("#first").prop("disabled", false);
          } else {
            $("#first").prop("disabled", true);
          }
        }
        $("#cad-username").on("input", function() {
          return __async(this, null, function* () {
            const userInput = $("#cad-username")[0];
            userInput.setCustomValidity("");
            function isDisponivel() {
              return __async(this, null, function* () {
                const response = yield fetch(
                  `http://localhost:3000/users?username=${userInput.value.trim().toLowerCase()}`
                );
                const users = yield response.json();
                return users.length === 0;
              });
            }
            if (userInput.validity.valid) {
              $(".patrnvalid").removeClass("text-secondary").addClass("fw-bold text-primary");
              $(".patrnvalid").find(".check-icon").text("\u2713").addClass("bg-primary");
              if (yield isDisponivel()) {
                $("#isdisp").removeClass("text-secondary").addClass("fw-bold text-primary");
                $("#isdisp").find(".check-icon").text("\u2713").addClass("bg-primary");
                $("#cad-username").removeClass("bg-primary").addClass("bg-warning");
              } else {
                $("#isdisp").removeClass("text-primary fw-bold").addClass("text-secondary");
                $("#isdisp").find(".check-icon").text("\u2715").removeClass("bg-primary");
                $("#cad-username").removeClass("bg-warning").addClass("bg-primary");
                userInput.setCustomValidity("User already exists");
              }
            } else {
              $("#cad-username").removeClass("bg-warning").addClass("bg-primary");
              $(".patrnvalid").removeClass("text-primary fw-bold").addClass("text-secondary");
              $(".patrnvalid").find(".check-icon").text("\u2715").removeClass("bg-primary");
              $("#isdisp").removeClass("text-primary fw-bold").addClass("text-secondary");
              $("#isdisp").find(".check-icon").text("\u2715").removeClass("bg-primary");
            }
            attButtonStep1();
          });
        });
        $("#cad-password").on("input", function() {
          const userInput = $("#cad-password")[0];
          userInput.setCustomValidity("N\xE3o preenchido");
          if (passVal1(userInput)) {
            $("#passVal1").removeClass("text-secondary").addClass("fw-bold text-primary");
            $("#passVal1").find(".check-icon").text("\u2713").addClass("bg-primary");
          } else {
            userInput.setCustomValidity("Senha n\xE3o tem letras mai\xFAsculas e min\xFAsculas");
            $("#passVal1").removeClass("text-primary fw-bold").addClass("text-secondary");
            $("#passVal1").find(".check-icon").text("\u2715").removeClass("bg-primary");
            $("#cad-password").removeClass("bg-warning").addClass("bg-primary");
          }
          if (passVal2(userInput)) {
            $("#passVal2").removeClass("text-secondary").addClass("fw-bold text-primary");
            $("#passVal2").find(".check-icon").text("\u2713").addClass("bg-primary");
          } else {
            userInput.setCustomValidity("Nome igual \xE0 senha");
            $("#passVal2").removeClass("text-primary fw-bold").addClass("text-secondary");
            $("#passVal2").find(".check-icon").text("\u2715").removeClass("bg-primary");
            $("#cad-password").removeClass("bg-warning").addClass("bg-primary");
          }
          if (passVal3(userInput)) {
            $("#passVal3").removeClass("text-secondary").addClass("fw-bold text-primary");
            $("#passVal3").find(".check-icon").text("\u2713").addClass("bg-primary");
          } else {
            userInput.setCustomValidity("Senha n\xE3o tem n\xFAmeros");
            $("#passVal3").removeClass("text-primary fw-bold").addClass("text-secondarydisplayName");
            $("#passVal3").find(".check-icon").text("\u2715").removeClass("bg-primary");
            $("#cad-password").removeClass("bg-warning").addClass("bg-primary");
          }
          if (passVal4(userInput)) {
            $("#passVal4").removeClass("text-secondary").addClass("fw-bold text-primary");
            $("#passVal4").find(".check-icon").text("\u2713").addClass("bg-primary");
          } else {
            userInput.setCustomValidity("Senha n\xE3o tem caracteres especiais");
            $("#passVal4").removeClass("text-primary fw-bold").addClass("text-secondary");
            $("#passVal4").find(".check-icon").text("\u2715").removeClass("bg-primary");
            $("#cad-password").removeClass("bg-warning").addClass("bg-primary");
          }
          if (!passVal0(userInput)) {
            userInput.setCustomValidity(
              "Senha n\xE3o tem caracteres suficientes para cumprir todos os requisitos"
            );
          }
          if (passVal1(userInput) && passVal2(userInput) && passVal3(userInput) && passVal4(userInput) && passVal0(userInput)) {
            $("#cad-password").removeClass("bg-primary").addClass("bg-warning");
            userInput.setCustomValidity("");
          }
          attButtonStep1();
        });
        function attButtonStep2(isValid) {
          $("#second").prop("disabled", !isValid);
        }
        $("#cad-riotid").on("input", function() {
          const userInput = $("#cad-riotid")[0];
          userInput.setCustomValidity("");
          let sides = [];
          sides = userInput.value.split("#");
          if (valRID1(sides)) {
            $("#valRID1").removeClass("text-secondary").addClass("fw-bold text-primary");
            $("#valRID1").find(".check-icon").text("\u2713").addClass("bg-primary");
          } else {
            userInput.setCustomValidity('ID n\xE3o possu\xED um \xFAnico "#"');
            $("#valRID1").removeClass("text-primary fw-bold").addClass("text-secondary");
            $("#valRID1").find(".check-icon").text("\u2715").removeClass("bg-primary");
            $("#cad-riotid").removeClass("bg-warning").addClass("bg-primary");
          }
          if (valRID2(sides)) {
            $("#valRID2").removeClass("text-secondary").addClass("fw-bold text-primary");
            $("#valRID2").find(".check-icon").text("\u2713").addClass("bg-primary");
          } else {
            userInput.setCustomValidity("O nome de jogo n\xE3o cumpre devidadmente os requisitos");
            $("#valRID2").removeClass("text-primary fw-bold").addClass("text-secondary");
            $("#valRID2").find(".check-icon").text("\u2715").removeClass("bg-primary");
            $("#cad-riotid").removeClass("bg-warning").addClass("bg-primary");
          }
          if (valRID3(sides)) {
            $("#valRID3").removeClass("text-secondary").addClass("fw-bold text-primary");
            $("#valRID3").find(".check-icon").text("\u2713").addClass("bg-primary");
          } else {
            userInput.setCustomValidity("A tagline n\xE3o cumpre devidamente os requisitos");
            $("#valRID3").removeClass("text-primary fw-bold").addClass("text-secondary");
            $("#valRID3").find(".check-icon").text("\u2715").removeClass("bg-primary");
            $("#cad-riotid").removeClass("bg-warning").addClass("bg-primary");
          }
          if (valRID1(sides) && valRID2(sides) && valRID3(sides)) {
            $("#valRID0").removeClass("text-secondary").addClass("fw-bold text-primary");
            $("#valRID0").find(".check-icon").text("\u2713").addClass("bg-primary");
            $("#cad-riotid").removeClass("bg-primary").addClass("bg-warning");
          } else {
            $("#valRID0").removeClass("text-primary fw-bold").addClass("text-secondary");
            $("#valRID0").find(".check-icon").text("\u2715").removeClass("bg-primary");
            $("#cad-riotid").removeClass("bg-warning").addClass("bg-primary");
          }
          const isValid = valRID1(sides) && valRID2(sides) && valRID3(sides);
          attButtonStep2(isValid);
        });
        function attButtonStep3() {
          const rankInput = $("input[name='rank']")[0];
          const subInput = $("input[name='sub']")[0];
          const rolesInput = $("input[name='roles']:checked").length;
          if (rankInput.validity.valid && subInput.validity.valid && rolesInput >= 1) {
            $("#third").prop("disabled", false);
          } else {
            $("#third").prop("disabled", true);
          }
        }
        $(document).on("change", "input[name='rank']", function() {
          const userInput = $("input[name='rank']:checked")[0];
          if (userInput.value === "RADIANTE") {
            $("input[name='sub']").prop("disabled", true).prop("required", false).prop("checked", false);
          } else {
            $("input[name='sub']").prop("required", true).prop("disabled", false);
          }
          attButtonStep3();
        });
        $("input[name='sub']").on("change", function() {
          attButtonStep3();
        });
        $("input[name='roles']").on("change", function() {
          let marked = $("input[name='roles']:checked").length;
          if (marked == 2) {
            $("input[name='roles']:not(:checked)").prop("disabled", true);
          } else {
            $("input[name='roles']:not(:checked)").prop("disabled", false);
          }
          attButtonStep3();
        });
        function attButtonStep4() {
          let userInput = $("input[name='aAgents']:checked").length;
          if (userInput >= 2) {
            $("#fourth").prop("disabled", false);
          } else {
            $("#fourth").prop("disabled", true);
          }
        }
        $(document).on("change", "input[name='aAgents']", function() {
          let userInput = $("input[name='aAgents']:checked").length;
          if (userInput === 8) {
            $("input[name='aAgents']:not(:checked)").prop("disabled", true);
          } else {
            $("input[name='aAgents']:not(:checked)").prop("disabled", false);
          }
          attButtonStep4();
        });
        const selectedAgents = [];
        $("#fourth").on("click", function() {
          return __async(this, null, function* () {
            let userAgentsInput = $("input[name='aAgents']:checked").length;
            const selectedInputs = $("input[name='aAgents']:checked");
            selectedAgents.length = 0;
            for (let i = 0; i < userAgentsInput; i++) {
              selectedAgents.push(selectedInputs[i].value);
            }
            yield loadSelectedAgents($("#cad-pAgents")[0], selectedAgents, "p");
            yield loadSelectedAgents($("#cad-fAgent")[0], selectedAgents, "f");
          });
        });
        function attButtonStep5() {
          const userpInput = $("input[name='pAgents']:checked").length;
          const userfInput = $("input[name='fAgent']:checked").length;
          if (userpInput <= 2 && userpInput >= 1 && userfInput === 1) {
            $("#fifty").prop("disabled", false);
          } else {
            $("#fifty").prop("disabled", true);
          }
        }
        $(document).on("change", "input[name='pAgents']", function() {
          const userInput = $("input[name='pAgents']:checked").length;
          if (userInput >= 2) {
            $("input[name='pAgents']:not(:checked)").prop("disabled", true);
          } else {
            $("input[name='pAgents']:not(:checked)").prop("disabled", false);
          }
          attButtonStep5();
        });
        $(document).on("change", "input[name='fAgent']", function() {
          const userInput = $("input[name='fAgent']:checked").length;
          if (userInput >= 1) {
            $("input[name='fAgent']:not(:checked)").prop("disabled", true);
          } else {
            $("input[name='fAgent']:not(:checked)").prop("disabled", false);
          }
          attButtonStep5();
        });
        $("#form-cadastro").on("submit", function(event) {
          event.preventDefault();
          const USERNAME = String($("#cad-username").val());
          const PASSWORD = String($("#cad-password").val());
          const RIOTID = String($("#cad-riotid").val()).trim();
          const RANK = String($("input[name = 'rank']:checked").val());
          const SRANK = String($("input[name=sub]:checked").val());
          let ROLES = [];
          $("input[name = 'roles']:checked").each(function() {
            ROLES.push(String($(this).val()));
          });
          const QAGENTS = [];
          $("input[name = 'qAgents']:checked").each(function() {
            QAGENTS.push(String($(this).val()));
          });
          const PAGENTS = [];
          $("input[name = 'pAgents']:checked").each(function() {
            PAGENTS.push(String($(this).val()));
          });
          const FAGENT = String($("input[name='fAgent']:checked").val());
          const DAYS = [];
          $("input[name = 'days']:checked").each(function() {
            DAYS.push(String($(this).val()));
          });
          const TIMES = [];
          $("input[name = 'times']:checked").each(function() {
            TIMES.push(String($(this).val()));
          });
          const COMMUNICATION = [];
          $("input[name = 'communication']:checked").each(function() {
            COMMUNICATION.push(String($(this).val()));
          });
          const Users = new User(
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
            COMMUNICATION
          );
        });
      });
    }
  });
  require_script();
})();
