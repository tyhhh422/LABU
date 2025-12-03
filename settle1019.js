function promiseSettle(promises){
    return new Promise((resolve,reject)=>{
        if(!Array.isArray(promises)){
            return resolve([]);
        }
        const len = promises.length;
        let count = 0;
        const result = new Array(len);
        for(let i=0;i<len;i++){
            Promise.resolve(promises[i]).then((res)=>{
                result[i] = {status:'fulfilled',value:res};
            })
            .catch((reason)=>{
                result[i] = {status:'rejected',reason:reason};
            })
           .finally(()=>{
            count++; //因为是异步，要等待执行完才可以
            if(count===len){
               return resolve(result);
            }
         } )
        }
    })
}
//且无法成为的父亲为