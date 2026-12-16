function color2grey(image) {
    let finalImage = []

  for(let i = 0; i < image.length; i++){
    let row2 = []

    for(let j = 0; j < image[i].length; j++){
        
        let sum = image[i][j].reduce((total, number) => {
            return total + number
        },0)

        let average = sum / 3
        let firstFinal = Math.round(average)

        let finalArr = []

        for(let k = 0; k < image[i][j].length; k++){
            finalArr.push(firstFinal)
        }
        row2.push(finalArr)
    }
    finalImage.push(row2)
  }
  return finalImage
}