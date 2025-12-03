import mongoose from "mongoose"

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI;
        if (!uri) throw new Error('MONGODB_URI is not set in environment');
        await mongoose.connect(uri, {
            // use new URL parser, unified topology are default in mongoose v6+
        });
        console.log("mongodb connected successfully");
    } catch (error) {
        console.error("error connecting to mongodb:", error.message || error);
        // Re-throw so caller can decide to exit
        throw error;
    }
}

export default connectDB;