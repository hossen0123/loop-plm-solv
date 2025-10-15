let sentance = "I, Love, JavaScript" ;
let word = sentance.split(",");
let count = 0 ;
for(let i = 0 ; i<word.length ; i++){
    if(word[i].trim() !== ""){
        count++;
    }
}
console.log("total sentance:", count);




// let sentance = "i, love, you, jumur, apu " ;
// let word = sentance.split(',');
// let count = 0 ;
// for(let i = 0 ; i<word.length ; i++){
//     if(word[i].trim(" ")){
//          count++;
//     }
// }
// console.log(count);