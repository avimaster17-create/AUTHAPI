const mongoose = require("mongoose");

const ConnectDB = (uri) => {
    console.log("DB connected");
    return mongoose.connect(uri,{
        useNewUrlParser:true,
        useUnifiedTopology: true,
    });
};
module.exports = ConnectDB;