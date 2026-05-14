const express = require('express');
const router = express.Router();
const { getBalance } = require('../utils/contract');

router.get('/EthBalanceApiTest', async (req, res) => {
    try {
        const { address } = req.query;

        if (!address) {
            return res.status(400).json({
                error: 'Address parameter is required'
            });
        }

        const balanceData = await getBalance(address);
        console.log('EthBalanceApiTest result:', balanceData);
        return res.json(balanceData);
    } catch (error) {
        console.error('EthBalanceApiTest error:', error.message);
        return res.status(500).json({
            error: 'Failed to fetch balance',
            message: error.message,
        });
    }
});

module.exports = router;
