// const fs = require('fs'); // modülü böyle tümüyle import ederseniz eğer aşağıdaki satırdaki komut ile
// fs.readFileSync //tüm metodlarına bu şekilde erişirsiniz...
const { readFileSync, writeFileSync } = require('fs') // Modulü yukarıdakinden farklı sadece kullanacağımız metodları çağırarak da kullanabiliriz!!  parçalama/dilimleme şeklinde...
console.log('start')
const first = readFileSync('../content/first.txt', 'utf8')
const second = readFileSync('../content/second.txt', 'utf-8')

console.log(first, second)

writeFileSync('../content/result-sync.txt', `Here is the result : ${first}, ${second}`, {
  flag: 'a',
})

console.log('done with this task')
console.log('stating th next one')
