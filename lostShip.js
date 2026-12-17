function findSpaceship(map) {
    let coordinates = [];
    let mapArr = map.split('\n')
    for(let i = mapArr.length -1; i >= 0;i--){
        for(let j = 0; j < mapArr[i].length; j++){
            if(mapArr[i][j] === "X"){
                return [j, mapArr.length - 1 - i]
            } 
        }
    }
    return "Spaceship lost forever."
};