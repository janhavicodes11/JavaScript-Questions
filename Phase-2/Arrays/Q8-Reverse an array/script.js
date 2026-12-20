/*
Goal:
Reverse an array without using the built-in reverse() method.

Approach:

Use two pointers: i (starting from the beginning) and j (starting from the end).

Use a temporary variable to swap the elements at both indexes.

Move i forward and j backward after every swap.

Repeat until both pointers meet or cross each other.

Concepts Practised:

Arrays and indexing

While loops

Temporary variables

Swapping two values

Two-pointer approach

Learning:
This problem helped me understand how swapping works and how two indexes can
be used to reverse an array manually.

No reverse() method or shortcuts used.
*/




//let arr=[10,20,30,40,50]
//let temp=arr[0]
//arr[0]=arr[arr.length-1]
//arr[arr.length-1]=temp
//console.log(arr)

let arr=[10,20,30,40,50]
let i=0
let j=arr.length-1
while(i<j){
let temp= arr[i] 
arr[i] = arr[j] 
arr[j]=temp
i++
j--
}
console.log(arr)
