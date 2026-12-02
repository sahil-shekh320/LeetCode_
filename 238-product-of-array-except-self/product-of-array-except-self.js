/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(arr) {
    let ans = []
    let pro = 1
    let zero = 0
    for(let i=0;i<arr.length;i++)
    {
        if(arr[i] !=0)
        {
            pro *=arr[i] 
        }else{
            zero++
        }
       
    }
    for(let i=0;i<arr.length;i++)
    {
        if(zero>1)
        {
            ans.push(0)
        }else if(zero === 1)
        {
            ans.push(arr[i] === 0 ? pro : 0)
        }else{
            ans.push(pro/arr[i])
        }
    }
    return ans 
};