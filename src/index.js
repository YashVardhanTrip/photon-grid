const express = require('express');
const app = express();
app.get('/', (req, res) => res.json({ name: 'photon-grid', version: '2.1.0' }));
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.listen(3000, () => console.log('Photon Grid running on :3000'));
