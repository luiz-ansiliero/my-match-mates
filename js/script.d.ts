type rankValorant = '' | 'Ferro' | 'Bronze' | 'Prata' | 'Ouro' | 'Platina' | 'Diamante' | 'Ascendente' | 'Imortal' | 'Radiante';
type subdivisionRank = '' | 'I' | 'II' | 'III';
type rolesValorant = '' | 'Iniciador' | 'Duelista' | 'Sentinela' | 'Controlador';
type agentsValorant = '' | 'Jett' | 'Phoenix' | 'Reyna' | 'Raze' | 'Yoru' | 'Neon' | 'Iso' | 'Waylay' | 'Sova' | 'Breach' | 'Skye' | 'KAY/O' | 'Fade' | 'Gekko' | 'Tejo' | 'Brimstone' | 'Omen' | 'Viper' | 'Astra' | 'Harbor' | 'Clove' | 'Miks' | 'Sage' | 'Cypher' | 'Killjoy' | 'Chamber' | 'Deadlock' | 'Vyse' | 'Veto' | 'Hush';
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
declare class user {
    private username;
    private password;
    private riotID;
    private rank;
    private sRank;
    private roles;
    private qAgents;
    private pAgents;
    private fAgent;
    private aDays;
    private aTimes;
    private communication;
    constructor(username: string, password: string, riotID: string, rank: rankValorant, sRank: subdivisionRank, roles: rolesValorant[], qAgents: agentsValorant[], pAgents: agentsValorant[], fAgent: agentsValorant, aDays: days[], aTimes: times[], communication: communication[]);
    getUser(): string;
}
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
declare function loadRanks(): Promise<tiers[] | null>;
interface agents {
    displayName: string;
    displayIcon: string | null;
}
declare function loadAgents(): Promise<any>;
//# sourceMappingURL=script.d.ts.map