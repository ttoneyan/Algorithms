//leetcode-167 toSum
// /**
//  * @param {number[]} numbers
//  * @param {number} target
//  * @return {number[]}
//  */
//167
var twoSum = function(numbers, target) {
    let left = 0;
    let right = numbers.length - 1;

    while (left < right) {
        let sum = numbers[left] + numbers[right];

        if (sum === target) {
            return [left + 1, right + 1]; // because it's 1-indexed, sksvum er mekic yst xndri
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }
};

// 202.
/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function(n) {
    let sum=0;
    let tver= new Set()
while(n!==1){
 if(tver.has(n)){
     return false;
 }
     tver.add(n);
 while(n!==0){
     let d=n%10
     sum+=d*d,
     n=Math.floor(n/10)
 }
 if(sum===1){
     return true;
 }
 n=sum;
 sum=0;
}
return true;
}

//13.
var romanToInt = function(s) {
    const obj={
        'I':1,
        'V':5,
        'X':10,
        'L':50,
        'C':100,
        'D':500,
        'M':1000,
    }
    let n=s.length;
    let result=obj[s[n-1]];
    for(let i=n-2; i>=0; --i){
    if(obj[s[i]]<obj[s[i+1]]){
        result-=obj[s[i]]
    }
    else{
        result+=obj[s[i]]
    }
    }
    return result;
}


//217.
var containsDuplicate = function(nums) {
    const s=new Set();
    for(let num of nums){
          if (s.has(num)) {
            return true;
          }
        s.add(num);
    }
    return false;
};


// Lecture 2. Using Two Pointers and Other Problem Solving Techniques
//20.
var isValid = function(s) {
    let arr=[]
     for(let i=0; i<s.length; ++i){
         if(s[i]==='('||s[i]==='{' || s[i]==='['){
             arr.push(s[i])
         }
         if(s[i]===')'||s[i]==='}' || s[i]===']'){
        let p= arr.pop()
     
         if((s[i]===')'&& p!='(')||
             (s[i]==='}'&& p!='{') ||
             (s[i]===']'&& p!='['))
             return false
             }}
     if (arr.length===0){
         return true
     }else {return false}
 }

 //11.
 var maxArea = function(height){
    let vol=0;
    let maxvol=0
    let left=0
    let right=height.length-1
  while(left<right){
            if(height[left]>=height[right]){
                vol=height[right]*(right-left)
                right--
                
            }else{
                vol=height[left]*(right-left)
                left++
            }
            if(vol>maxvol){
                maxvol=vol
            }
        }
    return maxvol   
};

//283
var moveZeroes = function(nums) {
    let index=0;
    for(let i=0; i<nums.length; ++i){
        if(nums[i]!==0){
            nums[index]=nums[i];
            index++;
        }
    }
    while(index<nums.length){
        nums[index]=0;
        index++
    }
};

//344.
var reverseString = function(s) {
let left=0; 
let right=s.length-1;
while(left<right){
    let tmp=s[left];
    s[left]=s[right];
    s[right]=tmp;
    left++; 
    right--;
}
return s;   
};

//227.
var calculate = function (s) {
    let stack = [];
    let num = '';
    let Operator = '+';
    for (let i = 0; i <= s.length; i++) {
        let char = s[i];
        if (char >= '0' && char <= '9') {
            num += char;
            continue;
        }
        if ((char < "0" || char > '9') && char !== " " || i === s.length) {
            if (Operator === "+") stack.push(Number(num))
            if (Operator === "-") stack.push(-Number(num))
            if (Operator === "*") stack.push(stack.pop() * Number(num))
            if (Operator === "/") stack.push(Math.trunc(stack.pop() / Number(num)));
            Operator = char;
            num = "";
        }

    }
    return stack.reduce((total, value) => total + value, 0);
};

//394.-chem haskanum ?????
var decodeString = function(s) {
    let stack = [];
    let integer = '';

    for (let i = 0; i < s.length; i++) {
        if (s[i] >= '0' && s[i] <= '9') {
            integer += s[i];  
        } else if (s[i] === ']') {
            let str = '';
            let char = stack.pop();

            while (char !== '[') {
                str = char + str;
                char = stack.pop();
            }

            let i = stack.pop();
            while (i > 0) {
                stack.push(str);
                i--;
            }

        } else {
            if (integer) {
                stack.push(+integer);
                integer = '';
            }

            stack.push(s[i]);
        }
    }

    return stack.join('');
};

var decodeString = function(s) {
    let numStack = [];   // Թվերի համար
    let strStack = [];   // Տեքստերի համար
    let currStr = '';
    let num = 0;
    for (let i = 0; i < s.length; i++) {
        let char = s[i];
        if (char >= '0' && char <= '9') {
            num = num * 10 + parseInt(char);  // կարող է լինել մի քանի նիշանոց թիվ
        } else if (char === '[') {
            numStack.push(num);
            strStack.push(currStr);
            num = 0;
            currStr = '';
        } else if (char === ']') {
            let repeatCount = numStack.pop();
            let prevStr = strStack.pop();
            currStr = prevStr + currStr.repeat(repeatCount);
        } else {
            currStr += char;
        }
    }
    return currStr;
};

//739.

var dailyTemperatures = function(temperatures) {
    let result = new Array(temperatures.length).fill(0);
    let arr=[];

    for (let i = 0; i < temperatures.length; i++) {
        while (arr.length > 0 && temperatures[i] > temperatures[arr[arr.length - 1]]) {
            let prevIndex = arr.pop();
            result[prevIndex] = i - prevIndex;
        }
        arr.push(i);
    }

    return result;
};



// 2nd version 


var dailyTemperatures = function(temperatures) {
    let arr=new Array(temperatures.length).fill(0);
    let stack=[];

    for(let i=temperatures.length-1; i>=0;--i){
        while(stack.length && temperatures[i]>=temperatures[stack[stack.length-1]]){
            stack.pop();
        }
        if(stack.length){
            arr[i]=stack[stack.length-1]-i;
        }
        stack.push(i);
    }
    return arr;
};

    

//503.
var nextGreaterElements = function(nums) {
    let result=[];
    for(let i=0; i<nums.length; ++i){
        let j=(i+1)%nums.length;
            while(nums[j]<=nums[i]){
        if(j===(i%nums.length))
        break;
        j=(j+1)%nums.length;
        }
        if(j!==i){
            result.push(nums[j]);
        }
        else{
            result.push(-1);
        }
    }
    return result;
};


var nextGreaterElements = function(nums) {
    let result = new Array(nums.length).fill(-1);
    let stack = [];

    for (let i = 0; i < 2 * nums.length; i++) {
        let num = nums[i % nums.length];
        while (stack.length && nums[stack[stack.length - 1]] < num) {
            let index = stack.pop();
            result[index] = num;
        }
        if (i < nums.length) {
            stack.push(i);
        }
    }

    return result;
};

//845
var longestMountain = function(arr) {
    let result=0;

    for (let i = 1; i < arr.length-1; i++) {
        let left=i-1;
        let right=i+1;
        if (arr[left]<arr[i] && arr[right]<arr[i]) {
            while(left>=0 && arr[left-1]<arr[left]){
                left--;
            }
            while(right<arr.length-1 && arr[right]>arr[right+1]){
                right++;
            }
            result=Math.max(result, right-left+1)
        }
    }

    return result;
};

//299
var getHint = function(secret, guess) {
    let arr=[];
    let bulls=0;
    let cows=0;
    for(let i=0; i<secret.length; ++i){
            if(secret[i]===guess[i]){
               bulls+=1;
            }
            else{
                arr[secret[i]]=(arr[secret[i]]??0)+1;
                arr[guess[i]]=(arr[guess[i]]??0)-1;
                cows+=arr[secret[i]]<=0?1:0;
                cows+=arr[guess[i]]>=0? 1:0;
            }
    }
    return `${bulls}A${cows}B`
    
};


//2nd version
var getHint = function(secret, guess) {
    let bullcount=0;
    let cowcount=0;
    let c1=new Array(10).fill(0);
    let c2=new Array(10).fill(0);
      for(let i=0;i<secret.length;++i){
          if(secret[i]!=guess[i]){
              c1[secret[i]]++;
              c2[guess[i]]++;
          }
          else{
              bullcount++
          }}
      for(let i=0;i<=9;++i){
          let count=Math.min(c1[i],c2[i])
          cowcount+=count
      }
         return `${bullcount}A${cowcount}B`;
      }


//26
var removeDuplicates = function(nums) {
    let k=1;
    for(let i=1; i<nums.length; ++i){
        if(nums[i]!==nums[k-1]){
            nums[k]=nums[i];
            k++;
        }
    }
    return k;
};
    


//88
var merge = function(nums1, m, nums2, n) {
    let i = m - 1; 
    let j = n - 1; 
    let k = m + n - 1;
    while (j >= 0) {
        if (i >= 0 && nums1[i] > nums2[j]) {
            nums1[k] = nums1[i];
            i--;
        } else {
            nums1[k] = nums2[j];
            j--;
        }
        k--;
    }
};

//1051
var heightChecker = function(heights) {
    let max = Math.max(...heights);
    let arr = new Array(max + 1).fill(0);
    let count = 0;
    let sorted = new Array(heights.length);
    for (let key of heights) {
        arr[key]++;
    }
    for (let i = 1; i < arr.length; i++) {
        arr[i] += arr[i - 1];
    }
    for (let i = heights.length - 1; i >= 0; i--) {
        sorted[arr[heights[i]] - 1] = heights[i];
        arr[heights[i]]--;
    }
    for (let i = 0; i < heights.length; i++) {
        if (heights[i] !== sorted[i]) {
            count++;
        }
    }
    return count;
};


//75.
//100%
var sortColors = function(nums) {
    let max=Math.max(...nums);
    let arr=new Array(max+1).fill(0);
    let sorted=[];
    for(let key of nums){
     arr[key]++;
    }
    for(let i=1; i<arr.length; ++i){
     arr[i]+=arr[i-1];
    }
    for(let i=nums.length-1;i>=0; --i){
     sorted[arr[nums[i]]-1]=nums[i];
     arr[nums[i]]--;
    }
 for (let i = 0; i < nums.length; i++) {
     nums[i] = sorted[i];
 }
 return nums;
 }

 //other version
var sortColors = function(nums) {
    for(let i=0; i<nums.length; ++i){
        for(let j=0; j < nums.length - 1 - i; j++) {
        if (nums[j] > nums[j + 1]) {
            let tmp = nums[j];
            nums[j] = nums[j + 1];
            nums[j + 1] = tmp;
        }
    }
}
return nums;
}; 

//other version [2,0,2,1,1,0]-100%
var sortColors = function(nums) {
    let count = {0:0,
                 1:0,
                 2:0}

    for (let i=0;i<nums.length;i++){
        count[nums[i]]++
    }

    let idx = 0;
    for (let color = 0 ; color < 3; color++){
        let freq = count[color];
        for (let j=0;j<freq;j++){
            nums[idx] = color;
            idx++
        }
    }
};

//1365.
var smallerNumbersThanCurrent = function(nums) {
    let max=Math.max(...nums);
    let arr=new Array(max+1).fill(0);
    for(let key of nums){
     arr[key]++;
    }
    for(let i=1; i<arr.length; ++i){
     arr[i]+=arr[i-1];
    }
 let result = [];
    for (let i=0; i<nums.length; ++i) {
        result.push(nums[i] === 0 ? 0 : arr[nums[i] - 1]);
    }

    return result;
};

//164-??????????????????????????/ays tarberakov time excedded e , chi linum, 
var maximumGap = function(nums) {
    if (nums.length < 2) return 0;

    let max = Math.max(...nums);
    let arr = new Array(max + 1).fill(0);
    let sorted = new Array(nums.length);
    for (let key of nums) {
        arr[key]++;
    }
    for (let i = 1; i < arr.length; ++i) {
        arr[i] += arr[i - 1];
    }
    for (let i = nums.length - 1; i >= 0; --i) {
        sorted[arr[nums[i]] - 1] = nums[i];
        arr[nums[i]]--;
    }
    let maxGap = 0;
    let dif=0;
    for (let i = 1; i < sorted.length; ++i) {
        dif=sorted[i]-sorted[i-1];
        maxGap = Math.max(maxGap, dif);
    }

    return maxGap;
};


//724
var pivotIndex = function(nums) {
    let leftSum=0;
    let sum=0;
    for(let i=0; i<nums.length; ++i){
        sum+=nums[i];
    }
     for (let i = 0; i < nums.length; ++i) {
        if (leftSum === sum - nums[i] - leftSum) {
            return i; 
        }
        leftSum += nums[i];
    }
    return -1;
};



//implementation QuickSort & MergeSort

//Lomuto

function lomuto(nums, left, right) {
    let pivot = nums[right];
    let nextSmall = left;
    for (let i = left; i < right; i++) {
        if (nums[i] < pivot) {
            [nums[i], nums[nextSmall]] = [nums[nextSmall], nums[i]];
            nextSmall++;
        }
    }
    [nums[right], nums[nextSmall]] = [nums[nextSmall], nums[right]];
    return nextSmall;
}
function quicksort(nums, left = 0, right = nums.length - 1) {
    if (left < right) {
        let pi = lomuto(nums, left, right);
        quicksort(nums, left, pi - 1);
        quicksort(nums, pi + 1, right);
    }
}
// Օրինակ օգտագործում
let arr = [10, 80, 30, 90, 40, 50, 70];
quicksort(arr);
console.log(arr);  // Արդյունք՝ [10, 30, 40, 50, 70, 80, 90]


//Hoare
function quickSort(nums, left = 0, right = nums.length - 1) {
    if (left < right) {
        let pivotIndex = hoarePartition(nums, left, right);
        quickSort(nums, left, pivotIndex);
        quickSort(nums, pivotIndex + 1, right);
    }
    return nums;
}

function hoarePartition(nums, left, right) {
    const pivot = nums[Math.floor((left + right) / 2)];
    let i = left;
    let j = right;

    while (true) {
        while (nums[i] < pivot) i++;
        while (nums[j] > pivot) j--;

        if (i >= j) return j;

        [nums[i], nums[j]] = [nums[j], nums[i]];
        i++;
        j--;
    }
}

// Օրինակ օգտագործում
let arr = [10, 80, 30, 90, 40, 50, 70];
quickSort(arr);
console.log(arr);  // Արդյունք՝ [10, 30, 40, 50, 70, 80, 90]


//randomized


//mergeSort implementation

function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
  }
  function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
      if (left[i] < right[j]) {
        result.push(left[i]);
        i++;
      } else {
        result.push(right[j]);
        j++;
      }
    }
    while (i < left.length) {
      result.push(left[i]);
      i++;
    }
    while (j < right.length) {
      result.push(right[j]);
      j++;
    }
    return result;
  }
  // Օրինակ օգտագործում
  const arr = [5, 2, 9, 1, 5, 6];
  console.log(mergeSort(arr)); // [1, 2, 5, 5, 6, 9]





//lecture 5

//implementation of MinHeap
class MinHeap{ 
    heap = [];

size(){
    return this.heap.length;
}
insert(value) {
    this.heap.push(value);
    this.heapifyUp(this.size()-1);
};

heapifyUp(i) {
    let current=i;
    let parent=Math.floor((current-1)/2);
    if(this.heap[current]<this.heap[parent]){
        this.swap(current, parent);
        this.heapifyUp(parent);
    }
};
swap = function(i,j) {
     [this.heap[i], this.heap[j]]=[this.heap[j],this.heap[i]];
};

extractMin(){
     this.swap(0, this.size()-1)
     const min=this.heap.pop();
     this.heapifyDown(0);
     return min;
};

heapifyDown(i) {
    let smallest=i;
    let left=2*i+1;
    let right=2*i+2;
    if(left<this.size() && this.heap[left]<this.heap[smallest]){
        smallest=left;
    }
    if(right<this.size() && this.heap[right]<this.heap[smallest]){
        smallest=right;
    }
    if(i!=smallest){
        this.swap(i, smallest);
        this.heapifyDown(smallest);
    }
    }
}
//189

var rotate = function(nums, k) {
    k = k % nums.length;
        swap(nums, 0, nums.length-1);
        swap(nums, 0, k-1);
        swap(nums, k, nums.length-1);
};

function swap(nums, left, right){
    while(left<right){
    [nums[left], nums[right]]=[nums[right], nums[left]];
    left++;
    right--;
}
};

//242

var isAnagram = function (s, t) {
    if (s.length != t.length) {
       return false;
    }
    return s.split("").sort().join() === t.split("").sort().join();
 };


 var isAnagram = function(s, t) {
    let hash={};
     if(s.length!==t.length){
        return false;}
   for (let i = 0; i < s.length; i++) {
        hash[s[i]] = (hash[s[i]] || 0) + 1;
    }

    for (let j = 0; j < t.length; j++) {
        if (!hash[t[j]]) {
            return false;
        }
        hash[t[j]]--;
    }

    return true;
};

//67
var addBinary = function(a, b) {
    let result = [];
    let c = 0;

    if (a.length < b.length) {
        a = a.padStart(b.length, '0');
    } else {
        b = b.padStart(a.length, '0');
    }
    if ((a[a.length - 1] === "0" && b[b.length - 1] === "1") || (a[a.length - 1] === "1" && b[b.length - 1] === "0")) {
        result.push(1);
        c = 0;
    }

    if (a[a.length - 1] === "1" && b[b.length - 1] === "1") {
        result.push(0);
        c = 1;
    }

    if (a[a.length - 1] === "0" && b[b.length - 1] === "0") {
        result.push(0);
        c = 0;
    }
    for (let i = b.length - 2; i >= 0; --i) {
        if ((a[i] === "0" && b[i] === "1") || (a[i] === "1" && b[i] === "0")) {
            if (c) {
                result.push(0);
                c = 1;
            } else {
                result.push(1);
                c = 0;
            }
        } else if (a[i] === "1" && b[i] === "1") {
            if (c) {
                result.push(1);
            } else {
                result.push(0);
            }
            c = 1;
        } else if (a[i] === "0" && b[i] === "0") {
            if (c) {
                result.push(1);
                c = 0;
            } else {
                result.push(0);
            }
        }
    }

    if (c === 1) result.push("1");

    return result.reverse().join('');
};


//48

var rotate = function(matrix) {
    for (let i = 0; i < matrix.length; ++i) {
        for (let j = i+1; j<matrix.length; ++j) {
            let tmp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = tmp;
        }
    }
    for (let i = 0; i < matrix.length; ++i) {
        matrix[i].reverse();
    }
};

//155.
var MinStack = function() {
    this.stack = [];
    this.minStack = [];
};

MinStack.prototype.push = function(x) {
    this.stack.push(x);
    if (this.minStack.length === 0 || x <= this.minStack[this.minStack.length - 1]) {
        this.minStack.push(x);
    }
};
MinStack.prototype.pop = function() {
    let removed = this.stack.pop();
    if (removed === this.minStack[this.minStack.length - 1]) {
        this.minStack.pop();
    }
};

MinStack.prototype.top = function() {
    return this.stack[this.stack.length - 1];
};
MinStack.prototype.getMin = function() {
    return this.minStack[this.minStack.length - 1];
};



//lecture 6

//215 1th is the method of quick select, but it doesnt work in leetcode
var findKthLargest = function(nums, k) {
    let target=nums.length-k;
    function partition(low=0, high=nums.length-1){
        let pivot=nums[high];
        let nextSmall=low;
        for (let i = low; i < high; ++i) {
                if (nums[i] < pivot) {
                    [nums[i], nums[nextSmall]] = [nums[nextSmall], nums[i]];
                    nextSmall++;
                }
            }
         [nums[high], nums[nextSmall]] = [nums[nextSmall], nums[high]];
    if(nextSmall===target){
        return nums[nextSmall];
    }
    else if(nextSmall<target){
        return partition(nextSmall+1, high);
    }
    else {
        return partition(low, nextSmall-1);
    }
    }
    return partition(0, nums.length-1);
    }

    //2nd is working

    class MinHeap{ 
        heap = [];
    
    size(){
        return this.heap.length;
    }
    insert(value) {
        this.heap.push(value);
        this.heapifyUp(this.size()-1);
    };
    
    heapifyUp(i) {
        let current=i;
        let parent=Math.floor((current-1)/2);
        if(this.heap[current]<this.heap[parent]){
            this.swap(current, parent);
            this.heapifyUp(parent);
        }
    };
    swap = function(i,j) {
         [this.heap[i], this.heap[j]]=[this.heap[j],this.heap[i]];
    };
    
    extractMin(){
         this.swap(0, this.size()-1)
         const min=this.heap.pop();
         this.heapifyDown(0);
         return min;
    };
    
    heapifyDown(i) {
        let smallest=i;
        let left=2*i+1;
        let right=2*i+2;
        if(left<this.size() && this.heap[left]<this.heap[smallest]){
            smallest=left;
        }
        if(right<this.size() && this.heap[right]<this.heap[smallest]){
            smallest=right;
        }
        if(i!=smallest){
            this.swap(i, smallest);
            this.heapifyDown(smallest);
        }
        }
    }
    
    var findKthLargest = function(nums, k) {
    const heap=new MinHeap();
    for(let num of nums){
        heap.insert(num);
        if(heap.size()>k){
            heap.extractMin();
        }
    }
    return heap.extractMin();
    }

    //347-
    var topKFrequent = function(nums, k) {
        let max= Math.max(...nums);
        let arr = new Array(max + 1).fill(0);
        for (let key of nums) {
            arr[key]++;
        }
    
        let heap = new MinHeap();
        for (let i = 0; i <= max; i++) {
            if (arr[i] > 0) {
                heap.insert([arr[i], i]);
                if (heap.size() > k) {
                    heap.extractMin();
                }
            }
        }
    
        const res = [];
        while (heap.size()) {
            res.push(heap.extractMin()[1]);
        }
    
        return res.reverse(); 
    };
    

class MinHeap{ 
        heap = [];
    
    size(){
        return this.heap.length;
    }
    insert(value) {
        this.heap.push(value);
        this.heapifyUp(this.size()-1);
    };
    
    heapifyUp(i) {
        let current=i;
        let parent=Math.floor((current-1)/2);
        if(this.heap[current]<this.heap[parent]){
            this.swap(current, parent);
            this.heapifyUp(parent);
        }
    };
    swap = function(i,j) {
         [this.heap[i], this.heap[j]]=[this.heap[j],this.heap[i]];
    };
    
    extractMin(){
         this.swap(0, this.size()-1)
         const min=this.heap.pop();
         this.heapifyDown(0);
         return min;
    };
    
    heapifyDown(i) {
        let smallest=i;
        let left=2*i+1;
        let right=2*i+2;
        if(left<this.size() && this.heap[left]<this.heap[smallest]){
            smallest=left;
        }
        if(right<this.size() && this.heap[right]<this.heap[smallest]){
            smallest=right;
        }
        if(i!=smallest){
            this.swap(i, smallest);
            this.heapifyDown(smallest);
        }
        }
    }


    //1985
    class MinHeap{ 
        heap = [];
    
    size(){
        return this.heap.length;
    }
    insert(value) {
        this.heap.push(value);
        this.heapifyUp(this.size()-1);
    };
    
    heapifyUp(i) {
            let current = i;
            let parent = Math.floor((current - 1) / 2);
            if (
                parent >= 0 &&
                (this.heap[current].length < this.heap[parent].length ||
                 (this.heap[current].length === this.heap[parent].length &&
                  this.heap[current] < this.heap[parent]))
            ) {
                this.swap(current, parent);
                this.heapifyUp(parent);
            }
        }
    swap = function(i,j) {
         [this.heap[i], this.heap[j]]=[this.heap[j],this.heap[i]];
    };
    
    extractMin(){
        if (this.size() === 0) return null;
         this.swap(0, this.size()-1)
         const min=this.heap.pop();
         this.heapifyDown(0);
         return min;
    };
    heapifyDown(i) {
            let smallest = i;
            let left = 2 * i + 1;
            let right = 2 * i + 2;
            if (left < this.size() &&
                (this.heap[left].length < this.heap[smallest].length ||
                 (this.heap[left].length === this.heap[smallest].length &&
                  this.heap[left] < this.heap[smallest]))
            ) {
                smallest = left;
            }
            if (
                right < this.size() &&
                (this.heap[right].length < this.heap[smallest].length ||
                 (this.heap[right].length === this.heap[smallest].length &&
                  this.heap[right] < this.heap[smallest]))
            ) {
                smallest = right;
            }
            if (i !== smallest) {
                this.swap(i, smallest);
                this.heapifyDown(smallest);
            }
        }
    }
    var kthLargestNumber = function(nums, k) {
    const heap=new MinHeap();
    for(let num of nums){
        heap.insert(num);
        if(heap.size()>k){
            heap.extractMin();
        }
    }
    return heap.extractMin();
    };


    //41
    var firstMissingPositive = function(nums) {
        let i=0;
            while(i<nums.length){
                const index=nums[i]-1
                if(nums[i]>0 && 
                 nums[i]<=nums.length &&
                 nums[i]!==nums[index]){
                [nums[i], nums[index]]=[nums[index],nums[i]]  }
            else { i++;}
        }
        for(let i=0; i<nums.length; ++i){
            if(i+1!==nums[i]){
                return i+1;
            }
        }
            return nums.length+1;
    };

    //448
    var findDisappearedNumbers = function(nums) {
        let i=0;
        let arr=[];
                while(i<nums.length){
                    const index=nums[i]-1
                    if(nums[i]<=nums.length &&
                     nums[i]!==nums[index]){
                    [nums[i], nums[index]]=[nums[index],nums[i]]  }
                else { i++;}
            }
            for(let i=0; i<nums.length; ++i){
                if(i+1!==nums[i]){
                    arr.push(i+1);
                }
            }
             return arr;
        }
//442
var findDuplicates = function(nums) {
    let i=0;
    let arr=[];
            while(i<nums.length){
                const index=nums[i]-1
                if(nums[i]<=nums.length &&
                 nums[i]!==nums[index]){
                [nums[i], nums[index]]=[nums[index],nums[i]]  }
            else { i++;}
        }
        for(let i=0; i<nums.length; ++i){
            if(i+1!==nums[i]){
                arr.push(nums[i]);
            }
        }
         return arr;
    };

    //643
    var findMaxAverage = function(nums, k) {
        let sum=0;
        let max=0;
        for(let i=0; i<k; ++i){
            sum+=nums[i];
        }
        max=sum;
        for(let i=k;i<nums.length; ++i){
            sum+=nums[i]-nums[i-k];
            max=Math.max(max,sum);
        }
        return max/k;
    };    


    //1456
    var maxVowels = function(s, k) {
        let count = 0;
        let max = 0;
    
        for (let i = 0; i < k; ++i) {
            if ("aeiou".includes(s[i])) {
                count++;
            }
        }
        max = count;
        for (let i = k; i < s.length; ++i) {
            if ("aeiou".includes(s[i - k])) {
                count--;
            }
            if ("aeiou".includes(s[i])) {
                count++;
            }
            max = Math.max(max, count);
        }
        return max;
    };

    //1456
    var maxVowels = function(s, k) {
        let arr=Array.from(s);
        let count = 0;
        let max = 0;
    
        for (let i = 0; i < k; ++i) {
            if (arr[i]=="a" || arr[i]=="e" || arr[i]=="i" || arr[i]=="o" || arr[i]=="u") {
                count++;
            }
        }
        max = count;
       for (let i = k; i < arr.length; ++i) {
            if (arr[i - k] == "a" || arr[i - k] == "e" || arr[i - k] == "i" || arr[i - k] == "o" || arr[i - k] == "u") {
                count--;
            }
            if (arr[i] == "a" || arr[i] == "e" || arr[i] == "i" || arr[i] == "o" || arr[i] == "u") {
                count++;
            }
            max = Math.max(max, count);
        }
    
        return max;
    };

//1876
    var countGoodSubstrings = function(s) {
        let arr=Array.from(s);
        let count = 0;
    
        for (let i = 0; i < arr.length-2; ++i) {
            if (arr[i]!==arr[i+1]&&
            arr[i]!==arr[i+2] &&
            arr[i+1]!==arr[i+2]) {
                count++;
            }
       }
        return count;
    };

    //1876
    var countGoodSubstrings = function(s) {
        let count = 0;
    
        for (let i = 0; i <= s.length - 3; ++i) {
            if (s[i] !== s[i+1] && s[i] !== s[i+2] && s[i+1] !== s[i+2]) {
                count++;
            }
        }
    
        return count;
    };
    
    //3
    var lengthOfLongestSubstring = function(s) {
        let set = new Set();
        let left = 0, max = 0;
    
        for (let right = 0; right < s.length; right++) {
            while (set.has(s[right])) {
                set.delete(s[left]);
                left++;
            }
            set.add(s[right]);
            max = Math.max(max, right - left + 1);
        }
    
        return max;
    }
//209
var minSubArrayLen = function(target, nums) {
    let left=0;
    let s=0;
    let len=Infinity;
    for(let right=0; right<nums.length; ++right){
        s+=nums[right];
        while(s>=target){
            s-=nums[left];
        len=Math.min(len, right-left+1)
        left++;
    }
}
return len === Infinity ? 0 : len;
}

//69
var mySqrt = function(x) {
    if (x === 0 || x === 1) return x;
   let left=1; 
   let right=x;
   let mid;
   while(left<=right){
       mid=Math.floor((left+right)/2);
   if(mid*mid==x){
       return mid;
       }
       else if(mid*mid<x){
          left=mid+1
       }
       else if(mid*mid>x){
           right=mid-1;
       }
       }
       return right;
   };

   //35.

   var searchInsert = function(nums, target) {
    let left=0;
    let right=nums.length-1;
    let mid=0;
    while(left<=right){
        mid=Math.floor((left+right)/2);
        if(nums[mid]==target){
            return mid;
        }
        else if(nums[mid]<target){
            left=mid+1;
        }
        else if(nums[mid]>target){
            right=mid-1;
        }
    }
    return left;
     
};

//1539
var findKthPositive = function(arr, k) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        let missing = arr[mid] - (mid + 1);

        if (missing < k) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return left + k;
};

//33-
var search = function(nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (nums[mid] === target) return mid;

        // Ձախ կողմը կարգավորված է
        if (nums[left] <= nums[mid]) {
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1; // թիրախը ձախում է
            } else {
                left = mid + 1; // թիրախը աջում է
            }
        }
        // Աջ կողմը կարգավորված է
        else {
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1; // թիրախը աջում է
            } else {
                right = mid - 1; // թիրախը ձախում է
            }
        }
    }

    return -1; // եթե չենք գտնում
};


//lecture 8

//Singly Linked List՝ push, pop, shift, unshift, search, insert

class Node {
    constructor(value) {
      this.value = value;
      this.next = null;
    }
  }
  
  class SinglyLinkedList {
    constructor() {
      this.head = null;
      this.tail = null;
      this.length = 0;
    }
  
    // ✅ push(value): ավելացնում է վերջում (O(1))
    push(value) {
      const newNode = new Node(value);
      if (!this.head) {
        this.head = this.tail = newNode;
      } else {
        this.tail.next = newNode;
        this.tail = newNode;
      }
      this.length++;
      return this;
    }
  
    // ✅ pop(): հեռացնում է վերջինը (O(n) — պետք է գտնենք նախավերջին)
    pop() {
      if (!this.head) return null;
  
      let current = this.head;
      let prev = null;
  
      while (current.next) {
        prev = current;
        current = current.next;
      }
  
      if (!prev) {
        this.head = this.tail = null;
      } else {
        prev.next = null;
        this.tail = prev;
      }
  
      this.length--;
      return current.value;
    }
   // ✅ unshift(value): ավելացնում է սկզբում (O(1))
   unshift(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.length++;
    return this;
  }

  // ✅ shift(): հեռացնում է առաջինը (O(1))
  shift() {
    if (!this.head) return null;
    this.head = this.head.next;

    if (!this.head) this.tail = null;
    this.length--;
    return this.head.value;
  }
  

  shift() {
    if (!this.head) return null; // դատարկ list
  
    let removedNode = this.head; // պահում ենք ջնջվելիք նոդը
    this.head = this.head.next;  // head-ը տեղափոխում ենք հաջորդ նոդի վրա
  
    if (!this.head) {            // եթե list-ը հիմա դատարկ է
      this.tail = null;          // tail-ը նույնպես դնում ենք null
    }
  
    this.length--;
    return removedNode.value;    // վերադարձնում ենք ջնջված նոդի արժեքը
  }

  // ✅ search(value): վերադարձնում է index կամ -1
  search(value) {
    let current = this.head;
    let index = 0;
    while (current) {
      if (current.value === value) return index;
      current = current.next;
      index++;
    }
    return -1;
  }

  // ✅ insert(index, value): ավելացնում է index դիրքում
  insert(index, value) {
    if (index < 0 || index > this.length) return false;
    if (index === 0) return this.unshift(value), true;
    if (index === this.length) return this.push(value), true;

    let current = this.head;
    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }

    const newNode = new Node(value);
    newNode.next = current.next;
    current.next = newNode;
    this.length++;
    return true;
  }

  print() {
    const result = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    console.log("List:", result.join(" -> "));
  }
}


  //DoublyLinkedList դասի համար JavaScript-ով գրած push, pop, shift, unshift, search, insert մեթոդները:

  class Node {
  constructor(value) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  // ✅ push(value): ավելացնում է վերջում (O(1))
  push(value) {
    const newNode = new Node(value);
    if (!this.tail) {
      this.head = this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
    this.length++;
  }

  // ✅ pop(): հեռացնում է վերջից (O(1))
  pop() {
    if (!this.tail) return undefined;

    const popped = this.tail;

    if (this.head === this.tail) {
      this.head = this.tail = null;
    } else {
      this.tail = popped.prev;
      this.tail.next = null;
      popped.prev = null;
    }

    this.length--;
    return popped.value;
  }

  // ✅ unshift(value): ավելացնում է սկզբում (O(1))
  unshift(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this.length++;
  }

  // ✅ shift(): հեռացնում է սկզբից (O(1))
  shift() {
    if (!this.head) return undefined;

    const shifted = this.head;

    if (this.head === this.tail) {
      this.head = this.tail = null;
    } else {
      this.head = shifted.next;
      this.head.prev = null;
      shifted.next = null;
    }

    this.length--;
    return shifted.value;
  }

  // ✅ search(value): վերադարձնում է index կամ -1
  search(value) {
    let current = this.head;
    let index = 0;
    while (current) {
      if (current.value === value) return index;
      current = current.next;
      index++;
    }
    return -1;
  }

  // ✅ insert(index, value): ավելացնում է տվյալ դիրքում (O(n/2))
  insert(index, value) {
    if (index < 0 || index > this.length) return false;
    if (index === 0) return this.unshift(value), true;
    if (index === this.length) return this.push(value), true;

    const newNode = new Node(value);
    let current;

    // optimize from front or back
    if (index < this.length / 2) {
      current = this.head;
      for (let i = 0; i < index; i++) {
        current = current.next;
      }
    } else {
      current = this.tail;
      for (let i = this.length - 1; i >= index; i--) {
        current = current.prev;
      }
    }

    newNode.prev = current.prev;
    newNode.next = current;
    current.prev.next = newNode;
    current.prev = newNode;

    this.length++;
    return true;
  }

  print() {
    const result = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    console.log("List:", result.join(" <-> "));
  }
}



//linked List
//141
var hasCycle = function(head) {
    let fast=head;
    let slow=head;
    while(fast && fast.next){
        fast=fast.next.next;
        slow=slow.next;
        if(slow===fast){
            return true;
        }
    }
    return false;
};

//206.

var reverseList = function(head) {
    let current=head;
    let prev=null;
    while(current){
        let next=current.next;
        current.next=prev;
        prev=current;
        current=next;
    }
    return prev;
};

//24.
var swapPairs = function(head) {
    let dummy={next:head}
    let current=dummy
    while(current.next && current.next.next){
        let first=current.next
        let second=current.next.next
        first.next=second.next
        second.next=first
        current.next=second
        current=first

    }
    return dummy.next    
};

//876
var middleNode = function(head) {
    let fast=head;
    let slow=head;
    while(fast && fast.next){
        slow=slow.next;
        fast=fast.next.next;
    }
        return slow;
};
//2095
var deleteMiddle = function(head) {
    if (!head || !head.next) return null;
    let fast=head;
    let slow=head;
    let prev=null;
    while(fast && fast.next){
        prev=slow
        slow=slow.next
        fast=fast.next.next
    }
        prev.next = slow.next;
        return head;
};

//83
var deleteDuplicates = function(head) {
    if (!head || !head.next) return head;
    let slow=head;
    while(slow && slow.next){
        if(slow.val===slow.next.val){
            slow.next = slow.next.next;
            }
                else{
                    slow=slow.next;
            }
    }
        return head;
};

//203
var removeElements = function(head, val) {
    let slow=head;
while(head && head.val===val) {
    head=head.next;
}
while(slow && slow.next){

    if(slow.next.val===val){
        slow.next = slow.next.next;
        }
            else{
                slow=slow.next;
        }
}
    return head;
};
//61-
var rotateRight = function(head, k) {
    if (!head || !head.next || k === 0) return head;
    // Հաշվենք երկարությունը
    let len = 1;
    let tail = head;
    while (tail.next) {
        tail = tail.next;
        len++;
    }
    // Կապենք վերջը սկզբի հետ՝ դարձնելով այն շրջանակային (circular)
    tail.next = head;
    // Գտնենք նոր պոչի տեղը (len - k % len - 1) և նոր գլխի տեղը (len - k % len)
    k = k % len;
    let stepsToNewHead = len - k;
    let newTail = head;
    for (let i = 0; i < stepsToNewHead - 1; i++) {
        newTail = newTail.next;
    }
    let newHead = newTail.next;
    newTail.next = null; // Կտրում ենք կապը՝ դարձնելով այն նոր պոչ
    return newHead;
};

//234
var isPalindrome = function(head) {
    if (!head || !head.next) return true;
    let fast = head;
    let slow = head;
    let prev = null;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    while (slow) {
        let next = slow.next;
        slow.next = prev;
        prev = slow;
        slow = next;
    }
    let left = head;
    let right = prev; 
    while (right) {
        if (left.val !== right.val) {
            return false;
        }
        left = left.next;
        right = right.next;
    }

    return true;
};




//lecture 9
//21
var mergeTwoLists = function(list1, list2) {
    let dummy={next:null}
    let current=dummy;
    while(list1 && list2){
        if(list1.val<list2.val){
            current.next=list1;
            list1=list1.next;
        }
        else{
            current.next=list2;
            list2=list2.next;
        }
        current=current.next;
    }
    current.next=list1 || list2;
    return dummy.next;
};
//148
var sortList = function(head) {
    if (!head || !head.next) return head;
   let slow=head; 
   let fast=head;
   let prev=null;
       while(fast && fast.next){
       prev=slow;
       fast=fast.next.next;
       slow=slow.next;
       }
       prev.next=null;

           const left=sortList(head);
           const right=sortList(slow);
           return merge(left, right)
       }


function merge(list1, list2) {
   let dummy={next:null}
   let current=dummy;
   while(list1 && list2){
       if(list1.val<list2.val){
           current.next=list1;
           list1=list1.next;
       }
       else{
           current.next=list2; 
           list2=list2.next;
       }
       current=current.next;
   }
   current.next=list1 || list2;
   return dummy.next;
}

//2
var addTwoNumbers = function(l1, l2) {
    let dummy={nect:null}
    let current=dummy; 
    let carry=0;
    while(l1 || l2 || carry){
        let v1=l1?l1.val:0;
        let v2=l2?l2.val:0;
        let sum=v1+v2+carry;
        current.next={val:sum%10,
                      next:null}
        carry=Math.floor(sum/10);
        current=current.next;
        if(l1){
            l1=l1.next;
        }
        if(l2){
            l2=l2.next;
        }
    }
    return dummy.next;
};

//875-?????????????????


//1290
var getDecimalValue = function(head) {
    let current=head;
    let prev=null;
    while(current){
        let next=current.next;
        current.next=prev;
        prev=current;
        current=next;
    }
    let sum=0;
    let x=0;
   while(prev){
    sum+=prev.val*Math.pow(2,x);
    x++;
    prev=prev.next;
   }
   return sum;
};

//19.


var removeNthFromEnd = function(head, n) {
    let current = head;
   let slow = head;
   let len = 0;

   while (current) {
       current = current.next;
       len++;
   }

   if (n === len) {
       return head.next;
   }

   current = head;

   for (let i = 0; i < len - n - 1; i++) {
       slow = slow.next;
   }

 if (slow.next) {
       slow.next = slow.next.next;
   }
   return head;
};


//2nd version

var removeNthFromEnd = function(head, n) {
    let current=head;
    let prev=null;
    while(current){
        let next=current.next;
        current.next=prev;
        prev=current;
        current=next;
    }
   let dummy = {next:prev}
    let temp = dummy;
    for (let i = 0; i < n - 1; i++) {
        temp = temp.next;
    }
    temp.next = temp.next.next;
    current = dummy.next;
    prev = null;
    while (current) {
        let next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }
    return prev;
};

//328
var oddEvenList = function(head) {
    if (!head || !head.next) return head;
   let odd = head;
   let even = head.next;
   let second = even; 
   while (even && even.next) {
       odd.next = even.next;
       odd = odd.next;
       even.next = odd.next;
       even = even.next;
   }
   odd.next = second;
   return head;
};


//92-?
var reverseBetween = function(head, left, right) {
   let dummy={next:head}
   let curr=dummy
    for(let i=1; i<left; i++){
        curr=curr.next
    }
    let beforereverse=curr
    let k=curr.next
    let prev=null
    let tail=k
    for(let i=0; i<=right-left; i++){
        let next=k.next
        k.next=prev
        prev=k
        k=next
    }
    beforereverse.next=prev
    tail.next=k
    return dummy.next
};

//142-?????????????????????

//445
var addTwoNumbers = function(l1, l2) {
    l1 = reverse(l1);
    l2 = reverse(l2);

    let dummy = {next:null};
    let current = dummy;
    let carry = 0;

    while (l1 || l2 || carry) {
        let v1 = l1 ? l1.val : 0;
        let v2 = l2 ? l2.val : 0;
        let sum = v1 + v2 + carry;
        carry = Math.floor(sum / 10);
      current.next={val:sum%10,
                      next:null}
        current = current.next;

        if (l1) l1 = l1.next;
        if (l2) l2 = l2.next;
    }

    return reverse(dummy.next);
};

function reverse(head) {
    let prev = null;
    let current = head;
    while (current) {
        let next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }
    return prev;
}

//42-??????????????????????
//705 & 706 chi stacvel?????????????????????????????



//lecture10
//706
var MyHashMap = function() {
    this.size = 11; 
     this.buckets = Array.from({ length: this.size }, () => []);
 };
 
 MyHashMap.prototype.hash = function(key) {
     return key % this.size;
 };
 
 /** 
  * @param {number} key 
  * @param {number} value
  * @return {void}
  */
 MyHashMap.prototype.put = function(key, value) {
     const index = this.hash(key);
     const bucket = this.buckets[index];
    for (let i = 0; i < bucket.length; i++) {
         if (bucket[i][0] === key) {
             bucket[i][1] = value;
             return;
         }
     }
     bucket.push([key, value]);
 };
 /** 
  * @param {number} key
  * @return {number}
  */
 MyHashMap.prototype.get = function(key) {
   const index = this.hash(key);
     const bucket = this.buckets[index];
 
     for (let i = 0; i < bucket.length; i++) {
         if (bucket[i][0] === key) {
             return bucket[i][1]; 
         }
     }
     return -1; 
 };
 
 /** 
  * @param {number} key
  * @return {void}
  */
 MyHashMap.prototype.remove = function(key) {
    const index = this.hash(key);
     const bucket = this.buckets[index];
 
     for (let i = 0; i < bucket.length; i++) {
         if (bucket[i][0] === key) {
             bucket.splice(i, 1);
         }
     }
 };
 




 //implementation of Hash Table

 class SimpleHashTable {
    constructor(size = 100) {
      this.buckets = new Array(size).fill(null).map(() => []);
      this.size = size;
    }
  
    // Պարզ hash ֆունկցիա՝ օգտագործում է key-ի սիմվոլների կոդերը
    hash(key) {
      let hashValue = 0;
      for (let i = 0; i < key.length; i++) {
        hashValue += key.charCodeAt(i);
      }
      return hashValue % this.size;
    }
  
    // ✅ PUT - ավելացնում կամ թարմացնում է արժեքը
    put(key, value) {
      const index = this.hash(key);
      const bucket = this.buckets[index];
  
      for (let i = 0; i < bucket.length; i++) {
        const [existingKey] = bucket[i];
        if (existingKey === key) {
          bucket[i][1] = value; // overwrite
          return;
        }
      }
  
      bucket.push([key, value]);
    }
  
    // ✅ GET - վերադարձնում է արժեքը ըստ key-ի
    get(key) {
      const index = this.hash(key);
      const bucket = this.buckets[index];
  
      for (let [existingKey, val] of bucket) {
        if (existingKey === key) return val;
      }
  
      return undefined;
    }
  
    // ✅ REMOVE - հեռացնում է key-ը
    remove(key) {
      const index = this.hash(key);
      const bucket = this.buckets[index];
  
      for (let i = 0; i < bucket.length; i++) {
        if (bucket[i][0] === key) {
          bucket.splice(i, 1);
          return;
        }
      }
    }
  }
  

 //145
 var postorderTraversal = function(root) {
    const result = [];
    function traverse(node) {
        if (!node) return;
        traverse(node.left);
        traverse(node.right);
        result.push(node.val);
    }
    traverse(root);
    return result;
};

//144
var preorderTraversal = function(root) {
    const result = [];
    function traverse(node) {        
        if (!node) return;
        result.push(node.val);
        traverse(node.left);
        traverse(node.right);
    }
    traverse(root);
    return result;
};

//94
var inorderTraversal = function(root) {
    const result = [];
    function traverse(node) {        
        if (!node) return;
        traverse(node.left);
        result.push(node.val);
        traverse(node.right);
    }
    traverse(root);
    return result;
};


//104

var maxDepth = function(root) {
        if (root === null) return 0;
        const leftDepth = maxDepth(root.left);
        const rightDepth = maxDepth(root.right);
        return 1 + Math.max(leftDepth, rightDepth);
    };

  //110
  var isBalanced = function(root) {
    function height(node) {
        if (!node) return 0;

        const left = height(node.left);
        if (left === -1) return -1;

        const right = height(node.right);
        if (right === -1) return -1;

        if (Math.abs(left - right) > 1) return -1;

        return 1 + Math.max(left, right);
    }

    return height(root) !== -1; 
};

//101
var isSymmetric = function(root) {
    
    function mirror(t1, t2){
        if(!t1 && !t2) return true;
        if(!t1 || !t2) return false;
        return t1.val == t2.val 
    && mirror(t1.left, t2.right)
        && mirror(t1.right, t2.left)
    }

    return mirror(root.left, root.right)
};

//102
var levelOrder = function(root) {
 const queue=[root]
    const result=[]
    if(!root){
        return []
    }
    while(queue.length>0){
         const size=queue.length
        const arr=[]
        for(let i=0; i<size; i++){
            const node=queue.shift()
            arr.push(node.val)
        if(node.left){
            queue.push(node.left)
        }
        if(node.right){
            queue.push(node.right)
        }}
        result.push(arr)
    }
    return result;
    };

    //107
    var levelOrderBottom = function(root) {
        const queue=[root]
        const result=[]
        if (!root) return [];
        while(queue.length>0){
            let size=queue.length
            let arr=[]
            for(let i=0; i<size; i++){
                const node=queue.shift();
                arr.push(node.val);
            if(node.left){
                queue.push(node.left)
            }
            if(node.right){
                queue.push(node.right)
            }
            }
            result.push(arr)
        }
        return result.reverse();  
    };

    //637
    var averageOfLevels = function(root) {
        if (!root) return [];
     const queue = [root];
     const result = [];
     while (queue.length > 0) {
         let size = queue.length;
         let sum=0;
         for (let i = 0; i < size; i++) {
             const node = queue.shift();
             sum+=node.val
             if (node.left) {
                 queue.push(node.left);
             }
             if (node.right) {
                 queue.push(node.right);
             }
         }
         let avg=sum/size
         result.push(avg);
     }
     return result;
 };

 //100
 var isSameTree = function(p, q) {
    if(!p && !q){
    return true
}
if(!p || !q){
    return false
}
return p.val == q.val
&& isSameTree(p.left, q.left) 
&& isSameTree(p.right, q.right)
};


//199
var rightSideView = function(root) {
    if (!root) return [];
    const result=[]
    const queue=[root]
    while(queue.length){
        let arr=[];
        let size=queue.length;
        for(let i=0; i<size; ++i){
            let node=queue.shift();
            arr.push(node.val);
            if(node.left) queue.push(node.left)
            if(node.right) queue.push(node.right)
        }
        result.push(arr.pop())
    }
    return result;
};

//1302

var deepestLeavesSum = function(root) {
        if (!root) return [];
    const queue = [root];
    const result = [];
    while (queue.length > 0) {
        let size = queue.length;
        let sum=0;
        for (let i = 0; i < size; i++) {
            const node = queue.shift();
            sum+=node.val
            if (node.left) {
                queue.push(node.left);
            }
            if (node.right) {
                queue.push(node.right);
            }
        }

        result.push(sum);
    }
    return result.pop();
};

var deepestLeavesSum = function(root) {
    const queue=[root]
  const result=[];
  if(!root) return [];
  while(queue.length){
    let size=queue.length;
    let arr=[];
    for(let i=0; i<size; ++i){
        const node=queue.shift();
        arr.push(node.val) ;
        if(node.left){
            queue.push(node.left)
        }  
        if(node.right){
            queue.push(node.right)
        }
        }
        result.push(arr);
  }
        let ptr=result.pop()
return ptr.reduce((a,b)=>a+b)
};

//226
var invertTree = function(root) {
    if (!root) return null;
const queue = [root];
while (queue.length > 0) {
 let size = queue.length;
 for (let i = 0; i < size; i++) {
     const node = queue.shift();
      const tmp = node.left;
      node.left = node.right;
      node.right = tmp;
     
     if (node.left) {
         queue.push(node.left);
     }
     if (node.right) {
         queue.push(node.right);
     }
 }
}
return root;
};


//Lecture 13- AVL
//993
var isCousins = function(root, x, y) {
    let xinfo=null;
    let yinfo=null;
    function dfs(node, depth, parent) {
    if (!node) return;

    if (node.val === x) {
        xInfo = {depth, parent};
    }
    if (node.val === y) {
        yInfo = {depth, parent};
    }

    dfs(node.left, depth + 1, node);
    dfs(node.right, depth + 1, node);
}

dfs(root, 0, null);

return (
    xInfo &&
    yInfo &&
    xInfo.depth === yInfo.depth &&
    xInfo.parent !== yInfo.parent
)
};


//257

var binaryTreePaths = function(root) {
    let result=[];
function dfs(node, path){
if(!node) return;
path+=node.val;
if(!node.left && !node.right){
    result.push(path); 
    }
else {
    dfs(node.left, path+ "->");
    dfs(node.right, path+ "->")
}
}
dfs(root, "")
return result;
};

//112

var hasPathSum = function(root, targetSum) {
    
    function dfs(node, sum){
        if(!node) return false;
        sum+=node.val;
        if(!node.left && !node.right){
           return sum===targetSum; 
            }
        return dfs(node.left, sum) ||
         dfs(node.right, sum);
    }
       
  return dfs(root, 0);
};


//113
var pathSum = function(root, targetSum) {
    let result=[];
    function dfs (node,sum,path){
        if(!node) return;
        sum+=node.val;
        path.push(node.val);
        if(!node.left && ! node.right){
            if(sum===targetSum){
                result.push([...path]);
            }
        }
            else{
                 dfs(node.left, sum, path);
                 dfs(node.right, sum, path)
            }
                 path.pop();

        }

    dfs(root, 0, []);
    return result;
    };


    //129
    var sumNumbers = function(root) {
        function dfs(node, path){
            if(!node) return 0;
                    path = path * 10 + node.val;
    
            if (!node.left && !node.right) {
                return path;
            }
    
            return dfs(node.left, path) + dfs(node.right, path);
        }
    
        return dfs(root, 0);
    };
    

    //114
    var flatten = function(root) {
        if (!root) return;
    flatten(root.left);
    flatten(root.right);
    const leftSubtree = root.left;
    const rightSubtree = root.right;
    root.left = null;            
    root.right = leftSubtree;      

    let lastNode = root;
    while (lastNode.right) {
        lastNode = lastNode.right;
    }
    lastNode.right = rightSubtree;  
};

//103

var zigzagLevelOrder = function(root) {
    if (!root) return [];

    const result = [];
    const queue = [root];
    let leftToRight = true;

    while (queue.length) {
        let size = queue.length;
        let arr = [];
        for (let i = 0; i < size; i++) {
            let node = queue.shift();
   if (leftToRight) {
                arr.push(node.val);
            } else {
                arr.unshift(node.val);
            }
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        result.push(arr);
        leftToRight = !leftToRight;
    }
    return result;
};

//958
var isCompleteTree = function(root) {
    const queue = [root];
    let end = false;

    while (queue.length) {
        let node = queue.shift();

        if (node === null) {
            end = true; 
        } else {
            if (end) {
                return false;
            }
            queue.push(node.left);
            queue.push(node.right);
        }
    }

    return true;
};


//111
var minDepth = function(root) {
    if (!root) return 0;

    let minleft = minDepth(root.left);
    let minright = minDepth(root.right);

    if (!root.left) return minright + 1;
    if (!root.right) return minleft + 1;

    return Math.min(minleft, minright) + 1;
};


//404
var sumOfLeftLeaves = function(root) {
    if (!root) return 0;
  let sum = 0;

  if (root.left && !root.left.left && !root.left.right) {
      sum += root.left.val;
  }
  sum += sumOfLeftLeaves(root.left);
  sum += sumOfLeftLeaves(root.right);

  return sum;
};