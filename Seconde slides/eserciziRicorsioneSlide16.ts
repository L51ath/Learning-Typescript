//implementare in modo ricorsivo le funzioni pari e dispari
function pari(n:number):boolean{
    if(n===0){
        return true 
    } else if(n<0) {
        return false
    } else {
        return pari(n-2)
    }
}
function dispari(n:number):boolean{
    if(n<0){
        return true
    } else if(n===0){
        return false
    } else {
        return dispari(n-2)
    }
}
//stesse funzioni con ricorsione mutua
function mPari(n:number):boolean{
    if(n===0){
        return true
    } else
         return mDispari(n-1)
}
function mDispari(n:number):boolean{
    if(n===0){
        return false
    } else 
        return mPari(n-1)
}


/*Implementare in modo ricorsivo la funzione
che restituisce il massimo comune divisore di a e b.*/
function mcd(a:number, b:number):number{
    if(a===1||b===1){
        return 1
    }else if(a===0){
        return b
    }else if(b===0){
        return a
    } else if(a===b){
        return b
    } else if(a>b){
        return mcd(a-b,b)
    } else {
        return mcd(a,b-a)
    } 
}

//Implementare in modo ricorsivo la funzione 
//che verifica se la stringa s è palindroma, cioè può essere letta ugualmente in 
//entrambi i versi.
function palindroma(s:string):boolean{
    if(s.length===0||s.length===1){
        return true
    } else if(s[0]!==s[s.length-1]){
        return false
    } else {
        return palindroma(s.slice(1,s.length-1))
    }
}

/*Data la grammatica con la seguente regola di produzione
S -> (S) | SS | ε 
scrivere una funzione ricorsiva che verifichi se una stringa è valida o meno.*/
function matchesGrammar(s:string):boolean{
    let prRamo:boolean = true
    let seRamo:boolean = true 
    let puntoSplit:number
    if(s===""){
        return true
    } 
    if(s==="("+ s.slice(1,s.length-1)+")"){
       prRamo = matchesGrammar(s.slice(1,s.length-1))
    }  else {
        prRamo = false
    }
    puntoSplit = puntoDiSplit(s)
    if(puntoSplit!==-1){
       seRamo = matchesGrammar(s.slice(0,puntoSplit)) &&
                matchesGrammar(s.slice(puntoSplit,s.length))
    } else {
        seRamo = false
    }
    return prRamo || seRamo
}
//funzione ausialiaria per capire dove splittare una stringa nel caso
//della produzione SS
function puntoDiSplit(s:string):number{
    let parenSinistra:number = 0
    let parenDestra:number = 0
    if(s[0]===")"){
        return -1
    }
    for(let i:number=0;i<s.length;i++){
        if(s[i]==="("){
            parenSinistra++
        } else if(s[i]===")"){
            parenDestra++
        }
        if(parenDestra===parenSinistra&&s[i+1] === "("){
            return i+1
        }
        if(parenDestra>parenSinistra){
            return -1
        }
    }
    return -1
}


//codifica il teorema di bolzano degli zeri
function trovaZero(a:number,b:number):number{
   if(Math.abs(b-a)<1e-6){
    return (a+b)/2
   } else if(f((a+b)/2)===0){
    return (a+b)/2
   } if(f((a+b)/2)>0&&f(b)>0){
        return trovaZero(a,(a+b)/2)
   } else if(f((a+b)/2)>0&&f(b)<0){
        return trovaZero(b,(a+b)/2)
   } else if(f((a+b)/2)<0&&f(b)>0){
        return trovaZero((a+b)/2,b)   
   } else if(f((a+b)/2)<0&&f(b)<0){
        return trovaZero((a+b)/2,a)
   } else {
    return NaN
   }
}
function f(x:number):number{
    return x**3 - 1
}

