import sequelize from "../connection/connection"

import {sequelize, DataTypes} from "sequelize";

const postSchema = sequelize.define("post", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
       
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users', // Refers to the 'users' table
            key: 'id'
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
    paranoid: true, // Enables soft deletes
    timestamps: true,
    tableName: 'posts'
});

sequelize.sync()
    .then(() => {
        console.log('Post table has been created successfully.');
    }
    ).catch((error) => {
        console.error('Unable to create the post table:', error);
    });
export default postSchema;