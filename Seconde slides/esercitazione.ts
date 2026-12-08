/*nel regno di Lilliput vige una legge bislacca: due persone si possono sposare solo se la somma delle loro altezze è almeno 100 cm.
Scrivere una funzione TypeScript:
function contaCoppie(altezze: number[]): number
che, dato un array con le altezze (in cm) di tutti gli abitanti, restituisca il numero di coppie di abitanti che si possono sposare legalmente.
Si contano coppie di persone diverse, e l'ordine non conta: (40, 60) e (60, 40) sono la stessa coppia. 
Due abitanti con la stessa altezza sono comunque persone diverse. L'array altezze non deve essere modificato.*/
function contaCoppie(altezze:number[]):number{
    let contatore:number = 0
    for(let i:number=0;i<altezze.length;i++){
        for(let j:number = i+1;j<altezze.length;j++){
            if(altezze[i]+altezze[j]>=100){
                contatore++
            }
        }
    }
    return contatore
}

/*
PILA DI SOSTANZE LIQUIDE

In un laboratorio è presente una pila di sostanze liquide
rappresentata da un array di oggetti.
Definire un tipo o un'interfaccia chiamato Sostanza.
Ogni sostanza è descritta da:
- nome: stringa
- densita: numero reale (g/cm³)

Le sostanze sono mantenute nell'array in modo che la sostanza
meno densa si trovi in cima alla pila e quella più densa in fondo.

Quando una nuova sostanza viene aggiunta:

- Deve essere inserita nella posizione corretta in base
  alla sua densità.
- Le sostanze devono rimanere ordinate per densità crescente.
- Se due sostanze hanno la stessa densità, quella arrivata
  per prima deve rimanere prima nell'array.

Esempio:

[
    Alcol(0.79),
    Olio(0.92),
    Acqua(1.00),
    Mercurio(13.6)
]

Se viene aggiunta Glicerina(1.26), la pila diventa:

[
    Alcol(0.79),
    Olio(0.92),
    Acqua(1.00),
    Glicerina(1.26),
    Mercurio(13.6)
]

La sostanza in cima alla pila è Alcol(0.79).

Scrivere due funzioni:

1. aggiungiSostanza(pila, sostanza)
   Inserisce una sostanza nella pila, mantenendo
   l'ordinamento per densità crescente.

2. prelevaDallaPila(pila)
   Restituisce e rimuove la sostanza che si trova
   in cima alla pila.
*/
type Sostanza = {nome:string,densità:number}
function prelevaDallaPila(pila:Sostanza[]):Sostanza|undefined{
    return pila.shift()
}
function aggiungiSostanza(pila:Sostanza[],sostanza:Sostanza):void{
    for(var i:number=0;i<pila.length;i++){
        if(pila[i].densità>sostanza.densità){
            break
        }
    }
    if(i===pila.length){
        pila.push(sostanza)
    } else {
        pila.push(sostanza)
        for(let k:number = pila.length-1;k>i;k--){
            let temp:Sostanza = pila[k-1]
            pila[k-1] = pila[k]
            pila[k] = temp     
        }    
    }
}
/*
COMBINAZIONI DI MONETE

Abbiamo a disposizione monete di alcuni tipi
(ad esempio da 1, 2 e 5 centesimi).
Di ogni tipo possiamo usarne quante vogliamo.

Vogliamo sapere in quanti modi diversi si può pagare
esattamente un certo importo.

Conta solo quante monete di ogni tipo si usano,
non l'ordine in cui vengono utilizzate.

Ad esempio:
2 + 2 + 1 e 1 + 2 + 2 sono lo stesso modo.

Scrivere una funzione:

function contaModi(importo:number,monete:number[]):number

La funzione deve restituire il numero di modi diversi
di pagare esattamente importo utilizzando le monete
i cui valori sono contenuti nell'array monete.

PRECONDIZIONI:
- importo è un intero maggiore o uguale a 0.
- monete contiene interi positivi tutti diversi tra loro.

VINCOLI:
- Utilizzare esclusivamente la ricorsione.
- Non utilizzare cicli for, while o do/while.
- Non modificare l'array monete.

ESEMPIO 1:

importo = 5
monete = [1,2,5]

Combinazioni possibili:
5
2 + 2 + 1
2 + 1 + 1 + 1
1 + 1 + 1 + 1 + 1

Risultato: 4

ESEMPIO 2:

importo = 4
monete = [1,2]

Combinazioni possibili:
2 + 2
2 + 1 + 1
1 + 1 + 1 + 1

Risultato: 3

ESEMPIO 3:

importo = 3
monete = [2]

Risultato: 0

SUGGERIMENTO DEL PROFESSORE:
Ragionare sulla prima moneta dell'elenco.
*/
function contaModi(importo:number,monete:number[]):number{
    if(importo===0){
        return 1
    } else if(importo<0){
        return 0
    } else if(importo>0 && monete.length===0){
        return 0
    } 
    let [t,...r] = monete
    return contaModi(importo-t,monete) + contaModi(importo,r)
}
