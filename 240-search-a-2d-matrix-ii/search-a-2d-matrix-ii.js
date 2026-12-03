/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function(mat, target) {
    let m = mat.length
    let n = mat[0].length

    let r = 0;
    let c = n-1

    while(r<m && c>=0)
    {
        if(target<mat[r][c])
        {
            c--
        }else if(target>mat[r][c])
        {
            r++
        }else if(target === mat[r][c])
        {
            return true
        }
    }
    return false
};