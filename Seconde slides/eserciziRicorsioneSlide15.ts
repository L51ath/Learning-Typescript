//fibonacci ricorsivo
function fibonacci(n:number):number{
    if(n===0){
        return 0
    } 
    if(n===1){
        return 1
    }
    return fibonacci(n-2) + fibonacci(n-1) 
}
//Scrivere una funzione ricorsiva fibonacciPrimiN che, dato n, ritorna 
//un array contenente i primi n+1 numeri della successione
function fibonacciPrimN(n:number):number[]{
    let C:number[] = [0]
    if(n===0){
        return C
    } 
    let A:number[] = fibonacciPrimN(n-1)
    let fibN:number[] = [fibonacci(n)]
    return A.concat(fibN)
 }

/*Dati due numeri naturali a e b, implementare 
ricorsivamente le operazioni base:
● Somma (usando solo +1 e −1)
● Prodotto 
● Esponente ab (per convenzione 0⁰ = 1)*/
//Estendere somma e prodotto ai numeri interi negativi.
//somma
function somma(a:number,b:number):number{
    if(a===0){
        return b
    }else if(a>0){
        return somma(a-1,b+1)
    } else {
        return somma(a+1,b-1)
    }   
}
//prodotto
function prodotto(a:number,b:number):number{
   if(a===0){
    return 0
   } if(a>0){
        return b+prodotto(a-1,b)
    } else return -b+prodotto(a+1,b)
}
//esponente
function esponente(a:number,b:number):number{
    if(b===0){
        return 1
    } 
    return esponente(a,b-1) * a
}

/*stampaCifreRec: dato in input un numero naturale n in base dieci, 
stampa separatamente ogni sua cifra, dalla piú alla meno significativa. 
Con n=0, si ha [0].*/
function stampaCifreRec(n:number):void{
    if(n<10){
        console.log(n)
    } else{
    stampaCifreRec((n - n%10)/10)    
    console.log(n%10)
    }
}

/*arrayCifreRec: variante della precedente, che invece di stampare 
ritorna un array contenente le cifre di n, in ordine dalla piú alla meno 
significativa.*/
function arrayCifreRec(n:number):number[]{
    let a:number[] = []
    if(n<10){
        a.push(n)
    } else {
        let c:number[] = [n%10]
        a=arrayCifreRec((n - n%10)/10).concat(c)
    }
    return a
}
//ricorsione in coda
function arrayCifreRecCoda(n:number, r:number[]){
    r.unshift(n%10)

    if(n>9)
        return arrayCifreRecCoda((n-n%10)/10,r)

    return r
}

/*Una scala ha n ≥ 0 gradini, con altezze che si alternano: il primo è alto 1 cm, il 
secondo 2 cm, il terzo 1 cm, il quarto 2 cm, e così via. 
Scrivere una funzione ricorsiva altezza(n) che, dato un numero di gradini n, 
calcoli l'altezza totale della scala. Con n=0, si ha altezza 0*/
function altezza(n:number):number{
    let contatore:number = 0
    if(n===0){
        return contatore
    } else if(n%2===0){
        contatore= 2 + altezza(n-1)
    } else {
        contatore =  1 + altezza(n-1)
    }
    return contatore
}

/*Un negozio vende una serie di oggetti: il primo costa 1 euro, il secondo 2 euro, il 
terzo 3 euro, e così via. Gli oggetti devono essere acquistati in quest'ordine, senza 
saltarne nessuno.
Scrivere una funzione acquisti(b) che, dato un budget b ≥ 0, restituisca il 
massimo numero di oggetti acquistabili.
Scriverne una versione iterativa e una ricorsiva*/
function acquisti(b:number,p:number=1):number{
    if(b<p){
        return p-1
    } else {
        return acquisti(b-p,p+1)
    }
}
console.log(acquisti(8))


