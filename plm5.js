let word = "apple" ;
let common = "p";
let count = 0 ;
for(i = 0 ; i<word.length ; i++){
    if(word[i]===common){
        count++;
    }
}
console.log("total p:", count);