const Front_Port = 5173;
const Back_Port = 3008;

const Front_Origin = `http://localhost:${Front_Port}`;
const Back_Origin = `http://localhost:${Back_Port}`;

// Set these values in your local .env file.
// Never commit real credentials to GitHub.

const Secret_Key = process.env.SECRET_KEY || "YOUR_SECRET_KEY_HERE";

const Database_URI =
    process.env.DATABASE_URI ||
    "mongodb+srv://USERNAME:PASSWORD@YOUR_CLUSTER.mongodb.net/YOUR_DATABASE?retryWrites=true&w=majority";

const Blob_Read_Write_Token =
    process.env.BLOB_READ_WRITE_TOKEN || "YOUR_BLOB_TOKEN_HERE";

module.exports = {
    Front_Port,
    Back_Port,
    Front_Origin,
    Back_Origin,
    Database_URI,
    Secret_Key,
    Blob_Read_Write_Token,
};
