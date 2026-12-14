function findUnique(numbers) {
    let sortedArr = numbers.sort(function(a, b) {
        return a - b;
    });

    let NSortArr = [];

    for (let i = 0; i < sortedArr.length; i++) {
        NSortArr.push(sortedArr[i]);
    }

    for (let i = 0; i < NSortArr.length; i++) {
        if (NSortArr[i] !== NSortArr[i + 1] &&
            NSortArr[i] !== NSortArr[i - 1]) {
            return NSortArr[i];
        }
    }
}

