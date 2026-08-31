// Package imports
const app = require('express') (); // global

const PORT = 2007()
const HOSTNAME = '0.0.0.0';

// Server setup
const server = app.listen(PORT, HOSTNAME, () => {
    console.log(`Server is running on http://${HOSTNAME}:${PORT}`);
});

app.get('/', (req, res) => {
    return res.json({
        lname: 'Abellon',
        fname: 'Cj Nickole',
        mname: 'M',
        username: 'Sinji',
    }); 
});
