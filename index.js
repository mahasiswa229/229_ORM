const express = require('express');
const app = express();
const db = require('./models');
const port = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

db.sequelize.sync()
.then((result) => {
    app.listen(port, () => {
        console.log(`Server started`);
    })
}).catch((err) => {
    console.log(err);
});

app.post('/komiks', async (req, res) => {
    try {
        const komik = await db.Komik.create(data);
        res.send(komik);
    }
    catch (err) {
        res.send(err)   
     }
});

app.get('/komiks', async (req, res) => {
    try {
        const komiks = await db.Komik.findAll();
        res.send(komiks);
    }
    catch (err) {
        res.send(err)   
     }
});
