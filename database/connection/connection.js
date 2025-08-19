
import { Sequelize } from 'sequelize';

const sequelize =new Sequelize ('assignment6','root','',{
  host: 'localhost',
    dialect: 'mysql',
    port:'3606'
});
//You can use the .authenticate() function to test if the connection is OK:
try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}

export default sequelize ;