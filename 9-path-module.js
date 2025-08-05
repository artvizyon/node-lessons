const path = require('path')

console.log(path.sep)

// console.log(path.join('/content', '/subfolder', 'text.txt'));

const yol = path.join('/content', '/subfolder', 'text.txt')

console.log('dosyanın bulunduğu yol: ', yol)

const base = path.basename(yol)

console.log(base)

const absolute = path.resolve(__dirname, 'content', 'subfolder', 'text.txt')

console.log(absolute)
