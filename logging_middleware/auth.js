require("dotenv").config();
function getAuthHeader() {
    return {
        Authorization: `Bearer ${process.env.TOKEN}`
    };
}

module.exports = getAuthHeader;