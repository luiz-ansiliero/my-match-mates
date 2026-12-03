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
export async function loadRanks(): Promise<tiers[] | null> {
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

export async function loadAgents() {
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
