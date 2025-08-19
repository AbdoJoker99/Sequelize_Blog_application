
import { DataTypes } from "sequelize"; 
import sequelize from "../connection/connection.js";

let userSchema = sequelize.define("user", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
      
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
        checkPasswordLength(value) {
            if (value.length < 6) {
                throw new Error('Password must be at least 6 characters long');
            }
        }
    }

    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }

    },
    role: {
        type: DataTypes.ENUM('admin', 'user'),
        allowNull: false,
        defaultValue: 'user'
    },
    hooks: {
        beforeCreate: (user, options) => {
            if(user.name.length<=2){
                 throw new Error('Name must be at least 2 character long');
            }
        }
    },
      
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    timestamps: true,
    tableName: 'users'
});

userSchema.hasMany(postsSchema, { foreignKey: 'userId', as: 'posts' });
userSchema.hasMany(commentSchema, { foreignKey: 'userId', as: 'comments' });

sequelize.sync()
    .then(() => {
        console.log('User table has been created successfully.');
    }
    ).catch((error) => {
        console.error('Unable to create the user table:', error);
    });
