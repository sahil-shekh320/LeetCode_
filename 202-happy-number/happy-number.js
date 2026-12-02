/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function(n) {
    let set = new Set()
    while(true)
    {
        let sum = 0
        while(n>0)
        {
            let rem = n%10
            sum = sum+(rem*rem)
            n = Math.floor(n/10)
        }
        if(sum==1) return true
        if(set.has(sum)) return false
        else set.add(sum) 

        n=sum
    }

    return 



    // let org = n
    // let sum = 0
    // while(org>0)
    // {
    //     let num = org%10
    //     sum=sum+(num**2)
    //     org = Math.floor(org/10)
    // }
    // console.log(sum)
};