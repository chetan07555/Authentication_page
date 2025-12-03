import  yup from 'yup';

export const userSchema = yup.object({
    username: yup
        .string()
        .min(3, "Username must be at least 3 characters long")
        .trim()
        .required("Username is required"),
    email: yup
        .string()
        .email("Invalid email format")
        .required("Email is required"),
    password: yup
        .string()
        .min(4, "Password must be at least 4 characters long")
        .required("Password is required")
});

export const validateUser = (schema) => async (req, res, next) => {
    try {
        await schema.validate(req.body);
        next();
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
        
    }
};