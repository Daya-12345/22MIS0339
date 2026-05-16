const fs=require("fs");
async function Log(level,message){
    const log = `[${new Date().toISOString()}] ${level}: ${message}\n`;
    fs.appendFileSync("app.log",log);
}
module.exports=Log;