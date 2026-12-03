/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var setZeroes = function(mat) {
    let n = mat.length
    let m = mat[0].length

    let row =  new Array(n).fill(false)
    let col =  new Array(m).fill(false)

    for(let i=0;i<n;i++)
    {
        for(let j=0;j<m;j++)
        {
            if(mat[i][j] === 0 )
            {
                row[i] = true
                col[j] = true
            }
        }
    }

    for(let i=0;i<n;i++)
    {
        for(let j=0;j<m;j++)
        {
            if(row[i] || col[j])
            {
                mat[i][j] = 0
            }
        }
    }

    // return mat
};