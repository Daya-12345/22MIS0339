const { fetchDepots, fetchVehicles } = require("./api");
const knapsack = require("./knapsack");
const Log = require("../logging_middleware/logger");

async function run() {

    try {

        const depots = await fetchDepots();
        const vehicles = await fetchVehicles();

        for (const depot of depots) {

            const result = knapsack(
                vehicles,
                depot.MechanicHours
            );

            await Log(
                "INFO",
                `Depot ${depot.ID} -> Max Impact ${result}`
            );
        }

    } catch (err) {

        await Log("ERROR", err.message);
    }
}

run();