// Modules

const names = require('./4-names')
const sayHi = require('./5-utils')
const data = require('./6-alternative-flavor')

require('./7-mind-grenade')
sayHi('suzan')
sayHi(names.ali)
sayHi(names.veli)


// CommonJS, every file is modüle (by default)
// Modules - Encapsulated Code (only share minimum)

const names = require('./4-names');
const sayHi = require('./5-utils');

const data = require('./6-alternative-flavor');

require('./7-mind-grenade');

// console.log(data);

// console.log(names);

// sayHi(names.ali);
// sayHi(names.veli);
// sayHi('suzan');

// console.log(__dirname);
// setInterval(() => {
//     console.log('hello world');
// }, 1000);
