//primo algoritmo di ricerca
function ricerca(A:string[],dato:string):number{
    for(let i:number = 0;i<A.length;i++){
        if(A[i]===dato){
            return i
        } 
    }
    return -1
}
//secondo algoritmo di ricerca
type City = {sigla:string,prefisso:number}
function ricerca2(A:City[],dato:string):string{
    for(let i:number= 0;i<A.length;i++){
        if(A[i].sigla===dato){
            return `il prefisso di ${dato} è ${A[i].prefisso}`
        }
    }
    return "non esiste"
}


