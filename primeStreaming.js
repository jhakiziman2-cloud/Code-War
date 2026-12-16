function solve(a, b) {
    let numbers = "";
    let num = 2;

    while (numbers.length < a + b) {
        let isPrime = true;

        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            numbers += num;
        }

        num++;
    }

    return numbers.slice(a, a + b);
}