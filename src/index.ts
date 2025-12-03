/**
 * API Server - Dashboard Backend
 */

import express from 'express';

const app = express();

app.get('/api/config', (req, res) => { /* public config */ });
app.get('/api/stats', (req, res) => { /* balances & totals */ });
app.get('/api/transactions', (req, res) => { /* tx history */ });

app.use(express.static('public'));
app.listen(3000);
