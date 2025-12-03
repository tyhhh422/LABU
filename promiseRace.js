//会返回第一个 无论成功还是失败的promise
function promiseRace(promises){
    return new Promise((resolve,reject)=>{
        if(!Array.isArray(promises)){
            return reject('请输入正确的格式');
        }
        const len = promises.length;
        if(len===0) {return;}
        // for(let i=0;i<len;i++){
        //     Promise.resolve(promises[i]).then((res)=>{return resolve(res);})
        //     .catch((reason)=>{return reject(reason);})

        // }
        promises.forEach(promise=>{
            Promise.resolve(promise).then(resolve,reject);
        })
        //就是调用这个Promise.resolve(promise).then()的结果
    })
}