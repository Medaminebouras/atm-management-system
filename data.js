const fs = require('fs');
const path = require('path');
const USERS_FILE = path.join(__dirname, 'users.json');

function readUsers(){
    try{
        const data = fs.readFileSync(USERS_FILE, 'utf8');
        return JSON.parse(data);
    }catch (error) {
        console.error('Error reading users:', error);
        return [];
    }
}
function writeUsers(users){
    try{
        fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
    }catch (error) {
        console.error('Error writing users:', error);
    }
}
module.exports = {
    readUsers,
    writeUsers
};
