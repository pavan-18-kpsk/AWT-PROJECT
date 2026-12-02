import Joi from 'joi';

export const validateUserRegistration = (req, res, next) => {
    const schema = Joi.object({
        fullname: Joi.string().trim().min(3).max(60).required(),
        username: Joi.string().trim().min(3).max(30).required(),
        email: Joi.string().trim().email().required(),
        password: Joi.string().min(6).required()
    })

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({ status: false, message: error.details[0].message });
    }

    next();

}

export const validateUserLogin = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().trim().email(),
        username: Joi.string().trim(),
        password: Joi.string().min(6).required()
    })

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({ status: false, message: error.details[0].message });
    }

    next();

}