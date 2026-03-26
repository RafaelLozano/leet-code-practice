/*
Given an integer numRows, return the first numRows of Pascal's triangle.

In Pascal's triangle, each number is the sum of the two numbers directly above it as shown:

Example 1:

Input: numRows = 5
Output: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]
Example 2:

Input: numRows = 1
Output: [[1]]
 
Constraints:
1 <= numRows <= 30

more info: https://leetcode.com/problems/pascals-triangle

*/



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
