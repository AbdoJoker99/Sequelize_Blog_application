
export const userRouter = require('express').Router();

export const signup = async(req, res) => {
    try {
      let { username,email,password,role } = req.body;
      let exsisiuser =await userSchema.findOne({
        where: { email }
        });
        if(exsisiuser) {
            return res.status(400).send({ message: 'User already exists' });
        }
   // Here you would typically handle user registration logic
    let newUser = await userSchema.create({
        username,
        email,
        password,
        role
    });
     res.status(201).send({ message: 'User registered successfully', user: { username } });
    } catch (error) {
        console.error('Error during user registration:', error);
        res.status(500).send({ message: 'Internal server error' });
    }
}

export const updateUser = async (req, res) => {
    try {
        const { userId, username, email, password, role } = req.body;
        const user = await userSchema.findByPk(userId);
        
        if (!user) {
            return res.status(404).send({ message: 'User not found' });
        }

        user.username = username || user.username;
        user.email = email || user.email;
        user.password = password || user.password;
        user.role = role || user.role;

        await user.save();
        
        res.status(200).send({ message: 'User updated successfully', user });
    } catch (error) {
        res.status(500).send({ message: 'Error updating user', error: error.message });
    }
}

export const getUserByEmail = async (req, res) => {
    try {
        const { email } = req.query;
        const user = await userSchema.findOne({ where: { email } });
        
        if (!user) {
            return res.status(404).send({ message: 'User not found' });
        }

        res.status(200).send({ user });
    } catch (error) {
        res.status(500).send({ message: 'Error fetching user', error: error.message });
    }
}


export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await userSchema.findByPk(id);
        
        if (!user) {
            return res.status(404).send({ message: 'User not found' });
        }

        res.status(200).send({ user });
    } catch (error) {
        res.status(500).send({ message: 'Error fetching user', error: error.message });
    }
}