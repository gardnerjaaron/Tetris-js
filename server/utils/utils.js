export function createplayerid(){
    return 'player-' + Math.floor(Date.now() / 1000);
}

export function creategameid(){
    return 'game-' + Math.floor(Date.now() / 1000);
}