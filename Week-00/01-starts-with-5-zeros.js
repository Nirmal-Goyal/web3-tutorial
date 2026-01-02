const crypto = require("crypto")
let input = 0;

let hash = ""

while(true){
    hash = crypto.createHash('sha256').update(input.toString()).digest('hex')
    if(hash.startsWith("00000")) break;
    input++;
}

console.log("input:", input)
console.log("hash:", hash)