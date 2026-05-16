const axios = require("axios");
const getAuthHeader = require("../logging_middleware/auth");

const BASE_URL = "http://4.224.186.213/evaluation-service";

async function fetchDepots() {
    const response = await axios.get(
        `${BASE_URL}/depots`,
        {
            headers: getAuthHeader()
        }
    );

    return response.data.depots;
}

async function fetchVehicles() {
    const response = await axios.get(
        `${BASE_URL}/vehicles`,
        {
            headers: getAuthHeader()
        }
    );

    return response.data.vehicles;
}

module.exports = {
    fetchDepots,
    fetchVehicles
};