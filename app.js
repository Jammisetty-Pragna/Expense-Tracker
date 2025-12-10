const express = require('express');
const app = express();
const path = require('path');
const sequelize = require('./config/db');
const Expense = require('./models/Expense');
const expenseRoutes = require('./routes/expenseRoutes');

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/', expenseRoutes);

sequelize.sync().then(() => {
  console.log('Database synced');
  app.listen(3000, () => {
    console.log('✅ Server running on http://localhost:3000');
  });
});
