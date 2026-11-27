/*function counter(){
    var count=0
    return function(){
        count++
        console.log(count)
    }
}
var inc=counter()
inc()
inc()
inc()*/


// Question : Create two independent counters using your counter() function.
function counter(){
    var count1=0
    return function(){
count1++
console.log(count1)

    }
    
}
var counter1 = counter();
var counter2 = counter();

counter1()
counter1()
counter2()
