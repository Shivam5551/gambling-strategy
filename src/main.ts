import axios from "axios";

const defaultAmount = 1;
let startingAmount = 99;

const sendRequest = async (amount: number) => {
    const response = await axios.post('http://localhost:3000/gamble', {
        data: {
            target: 50.2,
            condition: "above",
            amount: amount
        }
    });
    return response;
}

async function main() {
    let amount = defaultAmount;
    let lossesInARow = 0;
    let time = 1;
    while (time) {
        console.log(`Betting amount ${amount}`);
        try {
            const response = await sendRequest(amount);
            if (response.data.amount == 0) {
                console.log(`Lost`)
                lossesInARow++;
                startingAmount -= amount*2;
                amount = amount * 2;
            } else {
                console.log(`Won`)
                lossesInARow = 0;
                startingAmount += amount;
                startingAmount -= defaultAmount;
                amount = defaultAmount;
            }
            await new Promise(resolve => setTimeout(resolve, 100));
            if (lossesInARow >= 16 || amount > startingAmount || startingAmount > 200) {
                console.log("Stopping");
                console.log("Final amount:", startingAmount);
                process.exit(0);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    }
}

main()