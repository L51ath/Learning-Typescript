function contaRepdigit(A:number[],b:number): number{
    let cont: number = 0
    for(let i: number = 0;i<A.length;i++){
        let nAttuale = A[i]
        console.log("Numero da analizzare:", nAttuale)
        let cifre: number[]= []
        let j: number = 0
        while(nAttuale>0){
            cifre[j] = nAttuale%b
            nAttuale = Math.floor(nAttuale/b)
            j++
        }
        console.log("Cifre estratte:", cifre)
        let cifra: number = cifre[0]
        let repDigit: boolean = true 
        for(let k: number = 0; k<cifre.length;k++){
            if(cifre[k]!==cifra){
                repDigit = false
                break
            }
        }
        console.log("È un repdigit?", repDigit)
        if(repDigit){
        cont = cont + 1 
        }
    }   
    console.log("Totale repdigit:", cont)
    return cont
}

//stessa funzione ma modulare 
function contaRepdigit2(A:number[],b:number): number{
    let cont:number = 0
    for(let i: number = 0;i<A.length;i++){
        let nAttuale = A[i]
        let cifre: number[] = estraiCifre(A[i],b)
        if(verificaRepdigit(cifre)){
            cont = cont+1
        }
    }
    return cont
}
//estrae le cifre della base
function estraiCifre(n:number,b:number=2): number[]{
    let a: number[] = []
    let j: number = 0
    while(n>0){
        a[j] = n%b
        n = Math.floor(n/b)
        j++
    }
    return a
}
//mi controlla se sono uguali
function verificaRepdigit(cifre:number[]):boolean{
    let v: boolean = true
    let c: number = cifre[0]
    for(let i: number = 0; i<cifre.length; i++){
        if(c!==cifre[i]){
            v = false
            break
        }
    }
    return v
}





//Scrivere una funzione conta1(n) con n un numero intero. La funzione deve contare e restituire i bit settati a 1 in a.
//con convenzione modulo e sengo 
function conta1(n:number):number{
    let a: number[] = []
    a.length = bitsNecessari(n)
    let conta: number = 0
    let caso:number = n>=0? n:-n
    for(let i: number = a.length-1; i>0;i--){
        a[i] = caso%2
        caso = Math.floor(caso/2)
    }
    if(n>=0){
        a[0] = 0
    } else {
        a[0] = 1
    }
    console.log(a)
    for(let j: number = 0; j<a.length; j++){
        if(a[j]===1){
            conta = conta + 1
        }
    }
    return conta 
}
//calcola i bits necessari per il numero
function bitsNecessari(n:number): number{
    let i:number = 0
    if(n>=0){
        while(n>2**(i-1) - 1){
            i++
        }
    } else if(n<0){
        while(n<-(2**(i-1) - 1)){
            i++
        }
    }
    return i
}






















