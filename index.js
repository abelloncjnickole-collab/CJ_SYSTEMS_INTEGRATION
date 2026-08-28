// Package imports
const express = require('express');

// Server Setup
const SERVER = express();
const PORT = 2007;
const HOSTNAME = '192.168.2.42';

SERVER.listen(PORT, HOSTNAME, () => {
    console.log(`Server is running at http://${HOSTNAME}:${PORT}`);
});

// req = request, res = response
SERVER.get('/', (req, res) => {
    return res.json({
        lname: 'Abellon',
        fname: 'CJ Nickole',
        mnitial: 'M'
    });
});