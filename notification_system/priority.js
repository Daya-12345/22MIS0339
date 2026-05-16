const weights = {
    Placement: 3,
    Result: 2,
    Event: 1
};

function getScore(notification) {

    return weights[notification.Type] || 0;
}

module.exports = getScore;