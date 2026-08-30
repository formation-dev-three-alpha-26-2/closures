
function counter () {
let x = 0
function plusUn () {
x++
 return x  
    
}
 return plusUn   
}



function counter (x) {
function plusUn () {
x++
 return x  
    
}
 return plusUn   
}


//version1
function pow(exponent) {
  return function(base) {
let res = 1
for(let i = 0 ; i < exponent ; i++) {
res*= base
     } 
  return res
  }
}
//version2
function pow(exponent) {
  return function(base) {
    return base ** exponent
  }
}
