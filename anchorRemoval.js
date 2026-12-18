function removeUrlAnchor(url){
    let theOther = []
    let newUrl = url.split("")
    for(let i = 0; i < newUrl.length; i++){
        theOther.push(newUrl[i])
        if(newUrl[i] === "#"){
            theOther.pop()
            break
        }
    }
    let theOtherString = theOther.join("")
    
    return theOtherString
}
