let text ="Hello";
let result = "" ;
for(let i = 0; i<text.length; i++){
    let x = text[i].toLowerCase();
     if(x !=='a' && x !=='e' && x !=='i' && x !=='o' && x !=='u'){
        result += text[i] ;
     }
}
console.log(result); 