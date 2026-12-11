function collatz(a0:number):number{
    //caso base sommo 0 per non contarlo nel numero di passi
    if(a0===1){
        return 0
    }
    //definizione della successione con il +1 per contare passi
    if(a0%2===0){
        return 1 + collatz(a0/2)
    } else if(a0%2!==0){
        return 1 + collatz(3*a0+1)
    }
    //caso input non valido
    return NaN
}
type Persona = {nome:string,eta:number}
function posizioneInCoda(coda:Persona[],persona:Persona):number{
    let contatore:number = 0
    for(let i:number= 0;i<coda.length;i++){
        if(coda[i].nome!==persona.nome){
            contatore++
        } else return contatore;
    }
    return -1
}
function mettiInCoda(coda:Persona[],persona:Persona):void{
    if(persona.eta<60){
        coda.push(persona)
    } else if(persona.eta>=60){
        coda.unshift(persona)
        for(let i:number=1;i<coda.length;i++){
            let temp:Persona
            if(coda[i].eta>=60){
                temp = coda[i]
                coda[i]=persona
                coda[i-1] = temp
            } else {
                break
            }
        }    
    }
}
function valutaSenzaParentesi(e:string[]):number{
    if(e.length===1 && e[0]!=="+"&&e[0]!=="-"){
        return Number(e[0])  
    } else if(e.length===2){
        return NaN 
    } else if(e.length===0){
        return NaN
    } 
    //uso la destrutturazione per valutare tutte le casistiche
    let [t,t1,t2,...r] = e
    if(t1==="+"){
        //qua dentro nel caso t o t2 fossero operatori diventano NaN e tutta
        //l'espressione diventa NaN
        t2 = String(Number(t)+Number(t2))
        return valutaSenzaParentesi([t2,...r])   
    } 
         if(t1==="-")
         //qua dentro nel caso t o t2 fossero operatori diventano NaN e tutta
         //l'espressione diventa NaN
        t2 = String(Number(t)-Number(t2))
        //t2 e sempre il valore derivante dall'operazione cosi se si arriva al 
        //caso in cui r non distribuisce piu valori si ritorna al caso base
        return valutaSenzaParentesi([t2,...r]) 
}
function valutaConParentesi(e:string[]):number{
    return 1
    
}