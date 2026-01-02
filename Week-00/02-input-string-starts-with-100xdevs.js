const crypto = require("crypto")
let input1 = "100xdevs";
let input2 = 0;

let hash = ""

while(true){
    hash = crypto.createHash('sha256').update(input1 + input2.toString()).digest('hex')
    if(hash.startsWith("00000")) break;
    input2++;
}

console.log("input:", input1+input2)
console.log("hash:", hash)