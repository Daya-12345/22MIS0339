const axios = require("axios");
const getScore = require("./priority");
const { token } = require("../logging_middleware/auth");
const Log = require("../logging_middleware/logger");

async function run() {

    try {

        const response = await axios.get(
            "http://4.224.186.213/evaluation-service/notifications",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const notifications = response.data.notifications;

        notifications.sort((a, b) => {

            const scoreDiff =
                getScore(b) - getScore(a);

            if (scoreDiff !== 0)
                return scoreDiff;

            return new Date(b.Timestamp)
                - new Date(a.Timestamp);
        });

        const top10 = notifications.slice(0, 10);

        await Log("INFO", "Top notifications calculated");

        console.table(top10);

    } catch (err) {

        await Log("ERROR", err.message);
    }
}

run();