/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function(numRows) {
    let result = [];
    for(let x=0; x<numRows;x++){
      const current = []
      for(let y =0;y<x+1;y++){
        if(y>0 && y<x){
          const sum = result[x-1][y-1] + result[x-1][y];
          current.push(sum)
        }
        else{
        current.push(1)
          
        }
      }
      
      result.push(current)
    }
    return result;
};

generate(4)
