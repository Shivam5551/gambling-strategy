import express from "express";

const app = express();

app.use(express.json());

let reqCount = 0;
const PORT = 3000;

app.use((req, _, next) => {
    console.log(`Request Count ${++reqCount}`);
    console.log(`Request url: ${req.originalUrl}`);
    next();
})

interface body {
    target: number;
    condition: "above" | "below";
    amount: number;
}

app.post("/gamble", async (req, res) => {
    try {
        const { target, condition, amount }: body = req.body.data;
        const random = Math.random() * 100;
        console.log(`Target: ${target}, condition: ${condition}, amount: ${amount}`)
        if (!target || !condition || !amount) {
            return res.status(411).json({
                success: false,
                message: "All inputs required"
            })
        }
        let returnAmount = 0;
        switch (condition) {
            case "above":
                if (random < target) {
                    returnAmount = 1.9*amount;
                }
                else {
                    returnAmount = 0;
                }
                break;
            case "below":
                if (random > target) {
                    returnAmount = 1.9*amount;
                }
                else {
                    returnAmount = 0;
                }
                break;
        }
        return res.status(200).json({
            success: true,
            amount: returnAmount
        })
    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({
            success: false,
            message: "Server Error!"
        })
    }
});

app.listen(3000, () => {
    console.log(`Server is listening on PORT ${PORT}`);
});