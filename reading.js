/*reading.js - gamovTvlit ramdenjer wavikiTxavt kvirashi 13 gverdze mets(bigDays)
da ramdens wavikiTxavT jamshi ert kvirashi(sum)*/


let sum = 0
const days = 7
let bigDays = 0
for( let i = 1 ; i <= 7; i++){
 if(i === 4)
    continue
    const pages = 10 + i
 sum += pages

 if(pages > 13)
    bigDays ++
}
console.log(bigDays)
console.log(sum)
console.log(sum / days) //sashualo

let i = 0
while( i <= 200){
    i += 15  /*ეს ამ ხაზზე დავწერე რადგან პირობა გვეუბნება რო წიგნი უნდა დამთავრდეს,
     console.logის ქვემოთ რომ დავსვი წიგნი ვერ დავამთავრეთ , 195ზე გავჩერდით*/
    
    console.log(i)
}



