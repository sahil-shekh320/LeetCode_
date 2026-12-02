/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[][]}
 */
var fourSum = function(nums, target) {
    let arr = nums.sort((a,b)=>{
        return(a-b)
    })
    let ans = []
    for(let i= 0;i<arr.length-3;i++)
    {
        if(i>0 && arr[i]==arr[i-1])
        {
            continue
        }
        for(let j=i+1;j<arr.length-2;j++)
        {
            if(j>i+1&&arr[j]==arr[j-1])
            {
                continue
            }
            let q = j+1
            let p = arr.length-1

            while(q<p)
            {
                let sum = arr[i]+arr[j]+arr[q]+arr[p]

                if(sum<target)
                {
                    q++
                }else if(sum>target)
                {
                    p--
                }else{
                    ans.push([arr[i],arr[j],arr[q],arr[p]])
                    q++
                    p--

                    while(q<p && arr[q] === arr[q-1])
                    {
                        q++
                    }
                }
            }
        }
    }
    return ans 
};