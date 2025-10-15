let vowels = "fardinadgrdtiuj";
let count = 0;
for(let i = 0; i<vowels.length ; i++){
    let x = vowels[i];
    if(x=="a" || x=="e" || x=="i" || x=="o" || x=="u"){
       count++;
    }
}
console.log(count);