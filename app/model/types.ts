export type rankValorant =
  | ''
  | 'FERRO'
  | 'BRONZE'
  | 'PRATA'
  | 'OURO'
  | 'PLATINA'
  | 'DIAMANTE'
  | 'ASCENDENTE'
  | 'IMORTAL'
  | 'RADIANTE';
export type subdivisionRank = '' | 'I' | 'II' | 'III';
export type rolesValorant = '' | 'Iniciador' | 'Duelista' | 'Sentinela' | 'Controlador';
export type agentsValorant =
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
export type days = '' | 'Seg' | 'Ter' | 'Qua' | 'Qui' | 'Sex' | 'Sab' | 'Dom';
export type times = '' | 'Man' | 'Tar' | 'Noi' | 'Mad';
export type communication = '' | 'Discord' | 'Voip' | 'Chat';
export class User {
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
  private available: boolean;
  private id?: string;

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
    available: boolean,
    id?: string,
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
    this.available = available ?? true;
    if (id) this.id = id;
  }

  public getUsername(): string {
    return this.username;
  }

  public getPassword(): string {
    return this.password;
  }

  public getRiotID(): string {
    return this.riotID;
  }

  public getRank(): rankValorant {
    return this.rank;
  }

  public getSRank(): subdivisionRank {
    return this.sRank;
  }

  public getRoles(): rolesValorant[] {
    return this.roles;
  }

  public getQAgents(): agentsValorant[] {
    return this.qAgents;
  }

  public getPAgents(): agentsValorant[] {
    return this.pAgents;
  }

  public getFAgent(): agentsValorant {
    return this.fAgent;
  }

  public getADays(): days[] {
    return this.aDays;
  }

  public getATimes(): times[] {
    return this.aTimes;
  }
  public isAvailable(): boolean {
    return this.available;
  }
  public setAvailable(status: boolean): void {
    this.available = status;
  }
  public getCommunication(): communication[] {
    return this.communication;
  }
  public getID(): string | undefined {
    return this.id;
  }
  public static fromJSON(userData: any): User {
    return new User(
      userData.username,
      userData.password,
      userData.riotID,
      userData.rank,
      userData.sRank,
      userData.roles ?? [],
      userData.qAgents ?? [],
      userData.pAgents ?? [],
      userData.fAgent,
      userData.aDays ?? [],
      userData.aTimes ?? [],
      userData.communication ?? [],
      userData.available ?? true,
      userData.id ?? '',
    );
  }
}
