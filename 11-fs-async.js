// const fs = require('fs'); // modülü böyle tümüyle import ederseniz eğer aşağıdaki satırdaki komut ile
// fs.readFile //tüm metodlarına bu şekilde erişirsiniz...
const { readFile, writeFile } = require('fs') // Modulü yukarıdakinden farklı sadece kullanacağımız metodları çağırarak da kullanabiliriz!!  parçalama/dilimleme şeklinde...

console.log('start')
readFile('../content/first.txt', 'utf8', (err, result) => {
  if (err) {
    console.log(err)
    return
  }
  const first = result
  readFile('../content/second.txt', 'utf8', (err, result) => {
    if (err) {
      console.log(err)
      return
    }
    const second = result
    writeFile(
      '../content/result-async.txt',
      `Here is the result : ${first}, ${second}`,
      (err, result) => {
        if (err) {
          console.log(err)
          return
        }
        console.log('done with this task')
      }
    )
  })
})
console.log('starting next task')
