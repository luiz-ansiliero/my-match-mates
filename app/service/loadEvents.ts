import type { agentsValorant } from '../model/types';
import { $ } from '../main';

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
export async function loadRanks(): Promise<tiers[] | undefined> {
  try {
    const raksDataAPI = localStorage.getItem('ranks');
    if (raksDataAPI !== null) {
      return JSON.parse(raksDataAPI);
    }
    const response = await fetch(`https://valorant-api.com/v1/competitivetiers?language=pt-BR`);
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    const ranksFromAPI: APIlistRank = await response.json();
    const tiers = ranksFromAPI.data[ranksFromAPI.data.length - 1]?.tiers;
    const filtredRanks: tiers[] = [];
    for (let i: number = 3; i <= 27; i += 3) {
      filtredRanks.push(tiers[i] as tiers);
    }
    localStorage.setItem('ranks', JSON.stringify(filtredRanks));
    return filtredRanks;
  } catch (error) {
    console.log('Falha ao carregar Ranks', error);
    $.toast({
      heading: 'Erro ao carregar RAnks',
      text: 'Não foi possível conectar à API do Valorant. Tente novamente mais tarde.',
      icon: 'error',
      position: 'top-right',
    });
  }
}
export interface agents {
  displayName: string;
  displayIcon: string | null;
  role: {
    displayName: string;
  };
}

export async function loadAgents(): Promise<agents[] | undefined> {
  try {
    const agentsDataAPI = localStorage.getItem('agents');
    if (agentsDataAPI !== null) {
      return JSON.parse(agentsDataAPI);
    }
    const response = await fetch(
      'https://valorant-api.com/v1/agents?language=pt-BR&isPlayableCharacter=true',
    );
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }
    const agentsFromAPI = await response.json();
    let filtredAgents: agents[] = [];
    for (let i: number = 0; i < agentsFromAPI.data.length; i++) {
      filtredAgents.push(agentsFromAPI.data[i]);
    }
    localStorage.setItem('agents', JSON.stringify(filtredAgents));
    return filtredAgents;
  } catch (error) {
    console.log('Falha ao carregar Agentes', error);
    $.toast({
      heading: 'Erro ao carregar Agentes',
      text: 'Não foi possível conectar à API do Valorant. Tente novamente mais tarde.',
      icon: 'error',
      position: 'top-right',
    });
  }
}

export async function AgentsListLoad(ul: HTMLUListElement) {
  const list = ul;
  $(list).empty();
  const agents = await loadAgents();
  if (!agents) return;
  for (const agent of agents) {
    const append = `<li class="col">
                        <input
                          type="checkbox"
                          name="aAgents"
                          id="a${agent.displayName.toUpperCase().replace('/', '')}"
                          value="${agent.displayName}"
                          class="d-none"
                        />
                        <label for="a${agent.displayName.toUpperCase().replace('/', '')}" class="w-100 mb-0">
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
}

export async function rankListload(ul: HTMLUListElement) {
  const list = ul;
  $(list).empty();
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
}

export async function loadSelectedAgents(
  ul: HTMLUListElement,
  selectedAgents: agentsValorant[],
  n: 'p' | 'f',
) {
  let name: string = '';
  if (n === 'p') {
    name = 'pAgents';
  } else {
    name = 'fAgent';
  }

  const agentsFromAPI = await loadAgents();
  if (!agentsFromAPI) return;
  $(ul).empty();

  let agents: agents[] = [];
  for (let i: number = 0; i < selectedAgents.length; i++) {
    const foundAgent = agentsFromAPI?.find(
      (agent) => agent.displayName === selectedAgents[i],
    ) as agents;
    if (foundAgent) {
      agents.push(foundAgent);
    }
  }
  for (const agent of agents) {
    const append = `<li class="col">
                      <input type="checkbox" name="${name}" id="${n}${agent.displayName.toUpperCase().replace('/', '')}" value="${agent.displayName}" class="d-none" />
                      <label for="${n}${agent.displayName.toUpperCase().replace('/', '')}" class="w-100 mb-0">
                        <figure class="agent-card-item mb-0">
                          <span class="agent-check-badge"></span>
                          <img class="agent-avatar" src="${agent.displayIcon}" alt="${agent.displayName}" />
                          <figcaption class="agent-name">${agent.displayName}</figcaption>
                        </figure>
                      </label>
                    </li>`;
    $(ul).append(append);
  }
}
