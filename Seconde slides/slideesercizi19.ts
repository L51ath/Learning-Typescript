/*Vogliamo definire una nuova successione Ln
 nel seguente modo:
❖ il termine di indice 0 vale 1: L0
=1
❖ il termine di indice 1 vale 2: L1
=2
❖ ogni termine successivo è uguale al precedente più il doppio di quello che lo 
precede: Ln
=Ln-1 
+ 2*Ln-2
I primi termini sono quindi: 1, 2, 2+2*1 = 4, 4+ 2*2 = 8, 8+2*4= 16, …
Scrivere una funzione ricorsiva successioneL(n) che, dato un intero n >= 0, 
restituisca il valore di Ln
.*/
function successioneL(n:number):number{
    if(n===0){
        return 1
    } else if(n===1){
        return 2
    } else{
        return successioneL(n-1) + 2*successioneL(n-2)
    }
}
/*Scrivere una funzione ricorsiva posizioniPari(a) che, dato un array non vuoto 
di numeri, restituisca un nuovo array contenente gli elementi che si trovano agli 
indici pari di a, mantenendone l’ordine.
L’array originale non deve essere modificato*/
function posizioniPari(a:number[]):number[]{
    if(a.length===0){
        return []
    } else if(a.length===1){
        return [a[0]]
    } 
    let [t,t1,...r] = a
    return [t].concat(posizioniPari(r))
}
/*Una partizione in k gruppi dei numeri {1,...,n} (n≥k) è una suddivisione dell’insieme 
in esattamente k gruppi non vuoti, in cui ogni elemento appartiene a un solo gruppo 
(l’ordine degli elementi nei gruppi e l’ordine dei gruppi non contano).
Si scriva in TypeScript una funzione ricorsiva contaPartizioni(n, k) che, dati n≥k 
interi positivi, restituisca il numero delle partizioni di {1,...,n} in k gruppi.
function contaPartizioni(n:number,k:number):number{





}*/


/*Scrivere una funzione ricorsiva segniAlternati(a) che, dato un array di numeri, 
restituisca true se e solo se tutti gli elementi sono diversi da zero e i loro segni si 
alternano: ogni elemento positivo deve essere seguito da uno negativo e viceversa.
L’array vuoto soddisfa la condizione, e un array con un solo elemento la soddisfa se 
l’elemento è diverso da zero*/
function segniAlternati(a:number[]):boolean{
    if(a.length===0){
        return true
    } else if(a.length===1&&a[0]!==0){
        return true 
    } else if(a.length===1&&a[0]===0){
        return false
    }
    let [t,t1,...r]  = a
    return conf(t,t1) && segniAlternati([t1,...r])
}
//funzione ausiliaria
function conf(a:number,b:number):boolean{
    if(a!==0&&b!==0){
        if(a<0&&b>0||b<0&&a>0){
            return true 
        } else {
            return false
        }
    } else {
        return false
    }
}

/*Scrivere una funzione ricorsiva sommeProgressive(a) che, dato un array di 
numeri a, restituisca un nuovo array in cui ogni elemento è la somma degli 
elementi di a dalla prima posizione fino alla posizione corrispondente.
L’array originale non deve essere modificato*/
function sommeProgressive(a:number[]):number[]{
    if(a.length===1){
        return [a[0]]
    } else if(a.length===0){
        return []
    }
    let [t,t1,...r] = a
    t1 = t+t1
    return [t].concat(sommeProgressive([t1,...r]))
}
