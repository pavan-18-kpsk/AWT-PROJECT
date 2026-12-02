import { JWT_Secret, isProduction } from "../config/config.js";
import UserModel from "../models/user.model.js";
import { comparePassword, hashPassword } from "../utils/password.util.js";
import jwt from "jsonwebtoken"

const authCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    // Cross-site requests (Vercel frontend -> Render backend) require SameSite=None over HTTPS.
    sameSite: isProduction ? 'none' : 'lax',
};

export const registerUser = async (req, res) => {

    try {
        const { fullname, username, email, password } = req.body;

        const userExists = await UserModel.findOne({
            $or: [
                { email: email.toLowerCase() },
                { username: username.toLowerCase() },
            ]
        })

        if (userExists) {
            return res.status(400).send({ status: false, message: "User with this email or username already exists" })
        }

        const hashedPassword = await hashPassword(password)

        const user = new UserModel({
            fullname,
            username: username.toLowerCase(),
            email: email.toLowerCase(),
            password: hashedPassword
        });

        await user.save();

        res.status(201).send({ status: true, message: `${user.fullname} saved successfully` });

    } catch (error) {
        console.log('error at user registration', error);
        res.status(500).send({ status: false, message: 'unknown error' });
    }

}
export const loginUser = async (req, res) => {

    try {

        const { email, username, password } = req.body;

        const userExists = await UserModel.findOne({
            $or: [
                email ? { email: email.toLowerCase() } : { email },
                username ? { username: username.toLowerCase() } : { username },
            ]
        })

        if (!userExists) {
            return res.status(404).send({ status: false, message: 'User not found' });
        }

        const comparedPassword = await comparePassword(password, userExists.password)

        if (!comparedPassword) {
            return res.status(401).send({ status: false, message: 'invalid username or password' });
        }

        const token = jwt.sign({ id: userExists._id }, JWT_Secret)
        res.cookie('token', token, {
            ...authCookieOptions,
            maxAge: 15 * 24 * 60 * 60 * 1000
        });

        res.status(200).send({
            status: true,
            message: "you have successfully logged in"
        });

    } catch (error) {
        console.log('error at login', error);
        res.status(500).send({ status: false, message: 'unknown error' });
    }

}

// Returns the currently authenticated user (derived from the JWT cookie).
export const getCurrentUser = async (req, res) => {
    try {
        const user = await UserModel.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).send({ status: false, message: 'user not found' });
        }
        res.status(200).send({ status: true, user });
    } catch (error) {
        console.log('error at fetching current user', error);
        res.status(500).send({ status: false, message: 'unknown error' });
    }
}

// Clears the auth cookie to log the user out.
export const logoutUser = async (req, res) => {
    res.clearCookie('token', authCookieOptions);
    res.status(200).send({ status: true, message: 'logged out successfully' });
}