/*reading.js - gamovTvlit ramdenjer wavikiTxavt kvirashi 13 gverdze mets(bigDays)
da ramdens wavikiTxavT jamshi ert kvirashi(sum)*/


let sum = 0
const readDays = 6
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
console.log(sum / readDays) //sashualo

let pagesRead = 15
let days = 0
while( pagesRead < 200){
    //i += 15  /*ეს ამ ხაზზე დავწერე რადგან პირობა გვეუბნება რო წიგნი უნდა დამთავრდეს,
     //console.logის ქვემოთ რომ დავსვი წიგნი ვერ დავამთავრეთ , 195ზე გავჩერდით*/
   
    console.log(pagesRead)
    
    pagesRead += 15
    
    days ++
    
}
console.log(days)

//pagesRead დავიწყე 15 დან რადგან 0 რომ ყოფილიყო პირველად 0ს ბეჭდავდა და გამოდის რომ პირველ დღეს 0 გვერდია წაკითხული.
//ამის ცვლილება შეიძლებოდა იმით რომ pagesRead += 15 აგვეტანა 26-ე ხაზზე  console.log(pagesRead)ის ზემოთ, და ბეჭდვა დაიწყება 15დან.
//  მაგრამ ამ შემთხვევაში გვერდების საბოლოო რაოდენობა ცდება 200ს (24 ხაზზე ძველ კომენტარშიც მიწერია). ამიტომ ეს გამოსავალი ვნახე



