//implementazioni ricorsive e iterative di algoritmi di sort


//SELECTION SORT
//selection sort iterativo
function selectionSortI(a:number[]):number[]{
    for(let i:number=0;i<a.length;i++){
        let minAtt:number = a[i]
        let temp:number
        for(let j:number=i+1;j<a.length;j++){
            if(minAtt>=a[j]){
                temp = minAtt
                minAtt = a[j]
                a[j] = temp
            }
        }
        a[i] = minAtt
    }
    return a
}
//iterativo con un solo scambio durante la scansione
function selectionSortp(a:number[]):number[]{
    for(let i:number = 0;i<a.length;i++){
        let minInd = i
        let temp:number 
        for(let j:number=i+1;j<a.length;j++){
            if(a[minInd]>=a[j]){
                minInd = j
            }
        }
        temp = a[i]
        a[i] = a[minInd]
        a[minInd] = temp
    }
    return a
}
//versione ricorsiva 
function selectionSortRec(a:number[]):number[]{
    console.log(a)
    if(a.length<=1){
         console.log(a)
        return a
    } else {
        let k:number = min(a)
        let minINd:number = a.indexOf(k)
        let temp:number = a[0]
        a[0] = k
        a[minINd] = temp
        console.log(a)
        return [a[0]].concat(selectionSortRec(a.slice(1)))
    }
}
//funzione ausiliaria per la versione ricorsiva
function min(a:number[]):number{
    if(a.length===1){
        return a[0]
    } else {
        let [t,...r] = a
        let k:number = min(r)
        if(t<k){
            return t
        } else return k
    }
}
//FINE SELECTION SORT





//MERGE SORT
//merge sort ricorsivo
function mergeSort(a:number[]):number[]{
    if(a.length<=1){
        return a
    } 
    let mid:number = Math.floor(a.length/2)
    return merge(mergeSort(a.slice(0,mid)),mergeSort(a.slice(mid,a.length)))

}
//funzione ausiliaria merge
function merge(a:number[],b:number[]):number[]{
    let i:number=0
    let j:number=0
    let c:number[] = []
    let k:number = 0
    while(i<a.length&&j<b.length){
        if(a[i]<b[j]){
            c[k] = a[i]
            i++
            k++
        } else {
            c[k] = b[j]
            k++
            j++
        }
    }
    if(i===a.length&&j!=b.length){
        while(j!==b.length){
            c[k] = b[j]
            j++
            k++
        }
    } else if(i!=a.length&&j===b.length){
        while(i!==a.length){
            c[k] = a[i]
            i++
            k++
        }
    } else {
        return c
    }
    return c
}
//FINE MERGE SORT






//QUICK SORT
//quick sort ricorsivo
function quickSort(a:number[]):number[]{
    if(a.length<=1){
        return a
    }
    let pivot:number=a[0]
    let piccoli:number[] = []
    let j:number = 0
    let grandi:number[] = []
    let k:number = 0
    for(let i:number=1;i<a.length;i++){
        if(a[i]>=pivot){
            grandi[k] = a[i]
            k++
        } else {
            piccoli[j] = a[i]
            j++
        }
    }
    return [...quickSort(piccoli),pivot,...quickSort(grandi)]
}






//RADIX SORT
//radix iterativo
function radixSort(a:number[]):number[]{
    let max:number = -Infinity
    //trovo il massimo per capire quanti passaggi farà il ciclo esterno
    for(let i:number = 0;i<a.length;i++){
        if(a[i]>max){
            max = a[i]
        }
    }
    let Ngrande=String(max).length
    let c:number[] = a
    for(let j:number=0;j<Ngrande;j++){
        let g:number[][] = [[],[],[],[],[],[],[],[],[],[]]
        for(let i:number = 0;i<c.length;i++){
            let n:number = Math.floor((c[i]/10**j))%10
            g[n].push(c[i])
        }
        let h:number[] = []
        c = h.concat(...g)
    }
    return c
}
//versione ricorsiva
//funzione ausiliara max
function Max(a:number[]):number{
    let Max:number = -Infinity
    for(let i:number=0;i<a.length;i++){
        if(Max<a[i]){
            Max = a[i]
        }
    }
    return Max
}
function radixSortRec(a:number[],digit:number=0,massimo:number=Max(a)):number[]{
    let b:number[][] = [[],[],[],[],[],[],[],[],[],[]]
    if(digit===String(massimo).length){
        return a
    }
    for(let i:number=0;i<a.length;i++){
        let n:number = Math.floor(a[i]/10**digit)%10
        b[n].push(a[i])
    }
    let vuoto:number[] = []
    a = vuoto.concat(...b)
    return radixSortRec(a,digit+1,massimo)
}


