function throttle(fn,delay){
    let lasTime=0
    return function(){
        let currentTime=Date.now()
        if(currentTime-lasTime>=delay){
            fn()
            lasTime=currentTime
        }
    }
}