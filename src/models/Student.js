const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  email: { 
    type: DataTypes.STRING, 
    allowNull: false, 
    unique: true 
  },
  phone: { 
    type: DataTypes.STRING 
  },
  gender: { 
    type: DataTypes.ENUM('male', 'female', 'other') 
  },
  dob: { 
    type: DataTypes.DATEONLY 
  },
  dateOfJoining: { 
    type: DataTypes.DATEONLY 
  },
  role: { 
    type: DataTypes.STRING 
  },
   skills: {
    type: DataTypes.JSON,  
    defaultValue: []      
  },
  status: { 
    type: DataTypes.TINYINT, 
    defaultValue: 1 
  },
  languages: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  avatarUrl: { 
    type: DataTypes.STRING 
  }
}, {
  tableName: 'student',
  timestamps: true,
});

module.exports = Student;
