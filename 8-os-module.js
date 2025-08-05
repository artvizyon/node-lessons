const os = require('os');

const user = os.userInfo();

console.log(user);

console.log(`The sistem Uptime is ${os.uptime()} seconds`);

const currentOS = {
  name: os.type(),
  release: os.release(),
  totalmem: os.totalmem(),
  freeMem: os.freemem(),
};
console.log(currentOS);
