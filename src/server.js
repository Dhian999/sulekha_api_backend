const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middlewares/errorHandler');
const sequelize = require('./config/database');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use(errorHandler);

(async () => {
try {
await sequelize.authenticate();
await sequelize.sync();
console.log('DB connected');
} catch (err) { console.error(err); }
})();

app.listen(process.env.PORT , () => 
    console.log(`Server listening on ${process.env.PORT }`));