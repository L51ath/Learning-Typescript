//funzione length
function len(a:number[]):number{
    if(a.length===0){
        return 0
    } 
    let [t,...r] = a
    return 1 + len(r)
}

//funzione somma
function sum(a:number[]):number{
    if (a.length===0){
        return 0
    }
    let [t,...r] = a
    return t + sum(r)
}

//funzione max
function max(a:number[]):number{
    if(a.length===0){
        return -Infinity
    } else if(a.length===1){
        return a[0]
    }
    let [t,...r] = a
    let k:number = max(r)
    if(t<k){
        return k
    } else {
        return t
    }
}

/*Scrivere una funzione TypeScript math che prende come primo parametro un 
operatore (stringa) e poi un numero indefinito di operandi (numeri), e applica 
l’operazione agli operandi, in sequenza. L’operatore può essere uno tra: '+', 
'-', '*', '/'*/
function math(s:string,...a:number[]):number{
    switch(s){
        case "+":
            if(a.length===0){
                return 0
            }
            let [t,...r] = a
            return t + math("+",...r)
        case "-":
            if(a.length===1){
                return a[0]
            }
            let [x,y,...r1] = a
            return math("-",x-y,...r1)
        case "*":
            if(a.length===0){
                return 1
            } 
            let [t1,...r2] = a  
            return t1 * math("*",...r2)  
        case "/":
            if(a.length===1){
                return a[0]
            }
            let [x1,y1,...r3] = a
            if(y1===0){
                return NaN
            }
            return math("/",x1/y1,...r3)
        default:
        return NaN
    }
}

/*Scrivere una funzione isSorted(a) con a un array di numeri. La funzione 
restituisce true se l'array è ordinato in senso strettamente crescente, false 
altrimenti. Risolverlo senza usare cicli (comandi for, while, do/while). Provare a 
risolverlo con .reduce()*/
function isSorted(a:number[]):boolean{
    if(a.length===0||a.length===1){
        return true 
    }
    let [t,t1,...r] = a
    if(t<t1){
        return isSorted([t1,...r])
    }
    return false
}
//tentativo con reduce
function isSorted1(a:number[]):boolean{
    if(a.length===0){
        return true
    }
    let c:number = a.reduce(conf,0)
    if(c===a.length-1){
        return true 
    }
    return false
}
//funzione ausialiaria 
function conf(z:number,a:number,i:number,e:number[]):number{
    if(i < e.length-1 && a < e[i+1]){
        return z+1
    }
    return z
}





/*Scrivere una funzione deframmenta(a), con a array di numeri. La funzione 
restituisce una copia di a da cui sono state eliminate le occorrenze dei numeri non 
ripetute in sequenza (ovvero in posizioni contigue dell'array) almeno una volta. 
Ad esempio dato l'array a = [1,1,2,3,3,3,2,2,4] la chiamata 
deframmenta(a) restituisce [1,1,3,3,3,2,2], dove gli elementi in posizione 2 e 
8 sono stati eliminati in quanto non ripetuti in sequenza.*/
function deframmenta(a:number[]):number[]{
    let c:number[] = []
    for(let i:number=0;i<a.length;i++){
        if(i===0){
            if(a[i]===a[i+1]){
                c.push(a[i])
            }
        } else if(i===a.length-1){
            if(a[i]===a[i-1]){
                c.push(a[i])
            }
        } else{
            if(a[i]===a[i-1]||a[i]===a[i+1]){
                c.push(a[i])
            }
        }
    }
    return c
}
//dopo prova altre soluzioni magari ricorsiva




/*Si scriva una funzione reverse(a) che, dato un array a, restituisca un nuovo array 
contenente gli stessi elementi di a, ma in ordine inverso. La funzione reverse non deve 
modificare a.*/
//metodo iterativo con e senza metodi su array
//iterativo puro
function reverse0(a:number[]):number[]{
    let c:number[] = []
    c.length = a.length
    let i:number = 0
    let j:number = a.length-1
    while(i<=j){
        c[i] = a[j]
        c[j] = a[i]
        i++
        j--
    }
    return c
}
//iterativa con metodi
function reverse1(a:number[]):number[]{
    let c:number[] = []
    for(let i:number = a.length-1;i>=0;i--){
        c.push(a[i])
    }
    return c
}
//ricorsiva con metodi e copia
function reverse2(a:number[]):number[]{
    let c:number[] = []
    let b:number[] = []
    for(let i:number = 0;i<a.length;i++){
        b[i] = a[i]
    }
    if(c.length===a.length){
        return c
    } else {
        c.push(b[b.length-1])
        b.pop()
        c=c.concat(reverse2(b))
    }
    return c
}
//ricorsiva con metodi
function reverse2P(a:number[]):number[]{
    if(a.length===0){
        return []
    } else return reverse2P(a.slice(1)).concat(a[0])
}
//ricorsiva con destrutturazione e spread 
function reverse3(a:number[]):number[]{
    if(a.length===0){
        return []
    }
    let [t,...r] = a
    let c:number[] = []
    c.push(t)
    return reverse3(r).concat(c)
    //o questo
    return [...reverse3(r),t]
}
   
