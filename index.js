import chalk from 'chalk';
import bcrypt from 'bcrypt'
import express from 'express';
import mongoose from 'mongoose';
import { userModel } from './model/userDataSchema.js';
const PORT = 8040;
const MONGODB_URI = 'mongodb+srv://Admin:Admin@cluster0.uabnmva.mongodb.net/';
const app = express();
app.use(express.json());

mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log(chalk.white.underline("MongoDB Connected Seccessfully..."));

    })
    .catch((err) => {
        console.log(err);

    })

app.post('/api/signup', async (req, res) => {

    try {
        const { firstName, lastName, email, password } = req.body

        if (!firstName || !lastName || !email || !password) {
            res.status(400).json({
                message: "required fields are missing",
                status: false,
            })
        }

        const encryptPassword = await bcrypt.hash(password, 10);

        const userObJ = {
            firstName,
            lastName,
            email,
            password: encryptPassword,
        }

        const saveData = await userModel.create(userObJ)

        res.status(200).json({
            message: "User Created Seccessfully..",
            
        });

    } catch (error) {

        res.status(500).json({
            message: "Internal Server Error",
            error,
        })

    }

});

app.get('/api/login', async (req, res) => {

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400).json({
                message: "required fields are missing",
                status: false,
            })
        }

        const getData = await userModel.findOne({ email })
        console.log(getData);

        if (!getData) {
            res.json({
                message: 'Invalid Credentials !!'
            });
            return;
        }

        const comparePassword = await getData.compare(password, getData.password);
        console.log(comparePassword);

        if (!comparePassword) {
            res.json({
                message: "Invalid Credentials !!"
            });
            return;

        }

        res.json({
            message: "Login Seccessfully..."
        })

    } catch (error) {

        res.status(500).json({
            
            message: "Inernal Server Error",
            error      
        })

    }

})

app.get('/', (req, res) => {
    res.json({
        message: "server is now running..."
    })
})

app.listen(PORT, () => {
    console.log(chalk.bgCyan.whiteBright.bold(`Server is running now on http://localhost${PORT}`));

})