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

/*Scrivere ordinaParole(a: string[]): string[] che restituisca una copia di a 
ordinata per lunghezza crescente e, a parità di lunghezza, in ordine alfabetico. a 
non deve essere modificato.
Suggerimento: definire comparaParole(a: string, b: string): number; le 
stringhe si confrontano con < e >*/
function ordinaParole(a:string[]):string[]{
    let c:string[] = []
    for(let i:number=0;i<a.length;i++){
        c[i] = a[i]
    }
    return c.sort(confronta)
}
//funzione ausiliaria per sort
function confronta(a:string,b:string):number{
    if(a.length!==b.length){
        return a.length-b.length
    } else if(a<b){
        return -1
    } else if(b<a) {
        return 1
    } else {
        return 0
    }
}



/*type Studente = { nome: string, media: number }. Scrivere 
classifica(s: Studente[]): Studente[] che restituisca una copia di s 
ordinata per media decrescente e, a parità di media, per nome in ordine 
alfabetico.*/
type Studente = {nome:string,media:number}
function classifica(s:Studente[]):Studente[]{
    return [...s].sort(confronto1)
}
//funzione ausiliaria di confronto per sort
function confronto1(a:Studente,b:Studente):number{
    if(a.media!==b.media){
        return b.media-a.media
    } else if(a.nome<b.nome){
        return -1
    } else if(b.nome<a.nome){
        return 1
    } else {
        return 0
    }
}


/*Scrivere mediana(a: number[]): number (a non vuoto) che restituisca 
l’elemento centrale di a ordinato; se gli elementi sono in numero pari, la media dei 
due centrali. a non deve essere modificato.*/
function mediana(a:number[]):number{
    let c:number[] = [...a].sort(confronto2)
    if(c.length%2!==0){
        return c[Math.floor(c.length/2)]
    } else {
        return (c[c.length/2]+c[c.length/2 - 1])/2
    }

}
//funzione confronto ausiliaria
function confronto2(a:number,b:number):number{
    return a-b
}



/*Scrivere selectionSortInPlace(a: number[]): void che ordini a 
modificandolo, senza ricorsione e senza creare altri array: per ogni posizione i, si 
cerca il minimo fra a[i], …, a[a.length-1] e lo si scambia con a[i].
Suggerimento: lo scambio si scrive [a[i], a[m]] = [a[m], a[i]]*/
function selectionSortInPlace(a:number[]):void{
    for(let k:number=0;k<a.length;k++){
        let min:number = k
        for(let j:number=k+1;j<a.length;j++){
            if(a[min]>a[j]){
                min = j
            }    
        }
        [a[k],a[min]] = [a[min],a[k]]
    }
}




/*Scrivere insertionSort(a: number[]): number[] che costruisca un nuovo 
array r, inizialmente vuoto, inserendo gli elementi di a uno alla volta nella 
posizione giusta: così r resta sempre ordinato.*/
function insertionSort(a:number[],c:number[] = []):number[]{
    if(a.length===0){
        return c
    }
    let [t,...r] = a
    for(let i:number = 0;i<c.length;i++){
        if(c[i]>=t){
            return insertionSort(r,[...c.slice(0,i),t,...c.slice(i,c.length)])
        } 
    }
    return insertionSort(r,[...c,t])
}
    


/*Scrivere mergeSortStringhe(a: string[]): string[] che ordini un array di 
stringhe per lunghezza crescente con il merge sort, usando nel merge la funzione 
comparaLen vista a lezione. A parità di lunghezza va mantenuto l’ordine di 
partenza (ordinamento stabile)*/
