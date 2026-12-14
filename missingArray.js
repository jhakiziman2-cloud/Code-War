function getLengthOfMissingArray(arrayOfArrays) {
    if(!arrayOfArrays || arrayOfArrays.length === 0){
        return 0
    } else if(arrayOfArrays.some(arr => !arr || arr.length === 0)) {
        return 0;
    }
    let sortedArr = arrayOfArrays.sort(function(a,b){
        return a.length - b.length
    })
    for(let i = 0; i < sortedArr.length - 1; i++){
        if(sortedArr[i].length + 1 !== sortedArr[i + 1].length){
            return sortedArr[i].length + 1
        }
    }
    return 0;
}
