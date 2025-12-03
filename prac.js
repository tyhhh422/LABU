function deepCopy(object){
    const result = {};
    if(typeof(object)!==object){
        return;
    }
    function realcopy(obj){
        for(const item of obj){
            if(typeof(item)===obj){
                result.item = obj.item;
            }
            else{
                realcopy(item);
            }
        }
    }
    realcopy(object);   
    return result;
}