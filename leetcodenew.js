//toneyaan-leetcode

//1

var twoSum = function(nums, target) {
    let map=new Map()
 
    for(let i=0; i<nums.length; ++i){
     let dif=target-nums[i];
     if(map.has(dif)) return [map.get(dif),i];
     map.set(nums[i],i)
    }
    return [];
 };

//14

var longestCommonPrefix = function(strs) {
    let out="";
    let min_length=strs[0].length;

    for(let i=1; i<strs.length; ++i){
        if(strs[i].length<min_length){
            min_length=strs[i].length;
        }
    }

    for(let j=0; j<min_length; ++j){
            let set= new Set(); 
        for(let i=0; i<strs.length; ++i){
            set.add(strs[i][j]);
    }
    if(set.size===1){             //set-y miayn tarber arjeqner e pahum
        out+=strs[0][j];
    }
    else{
        break;
    }
    }
    return out;
    
};

//26
var removeDuplicates = function(nums) {
    let k=1;
    for(let i=1; i<nums.length; ++i){
        if(nums[i]!==nums[k-1]){
            nums[k++]=nums[i];
        }
    }
    return k;
};

//27
var removeElement = function(nums, val) {
    let k=0; 
    for(let i=0; i<nums.length; ++i){
        if(nums[i]!==val){
            nums[k++]=nums[i];
        }
    }
    return k;
};

//191
var hammingWeight = function(n) {
    let count=0;
    let str='';

    while(n){
        let digit=n%2;
        str+=digit;
        n=Math.floor(n/2);
        }
        for(let i=0; i<str.length; ++i){
            if(str[i]==='1'){
                count++;
            }
        }
        return count;
};


//67

var addBinary = function(a, b) {
    let carry=0;
    let i=a.length-1;  //1
    let j=b.length-1;  //0
    let result="";

    while(i>= 0 || j>=0 || carry){
        let sum = carry;
        if(i>=0) sum+=+a[i--];
        if(j>=0) sum+=+b[j--];

        result=(sum%2)+ result;
        carry=Math.floor(sum/2);}
        return result;
    }

 //136
    var singleNumber = function(nums) {
        let res=nums[0];
        for(let i=1; i<nums.length; ++i){
            res^=nums[i];
        }
        return res;
    };

//192

var reverseBits = function(n) {
    let result = 0;

    for (let i = 0; i < 32; i++) {
        result = (result << 1) | (n & 1); 
        n = n >>> 1;                      
    }

    return result >>> 0; 
};

//58
var lengthOfLastWord = function(s) {
    let count=0;

    for(let i=s.length-1; i>=0; --i){
        if(s[i]!==" "){
            count++;
        }
        else if(count>0){
            break;
        }
    }
    return count;
};

//13
var romanToInt = function(s) {

    let obj={
    I:1,
    V:5,
    X:10,
    L:50,
    C:100,
    D:500,
    M:1000,
    }
    let result=obj[s[s.length-1]];
    for(let i=s.length-2; i>=0; --i){
        if(obj[s[i]]<obj[s[i+1]]){
          result-=obj[s[i]];
        }
        else{
            result+=obj[s[i]];
        }
    }
    return result;
    };

    //125
    var isPalindrome = function(s) {
        s = s.toLowerCase();
    
        let is_Palindrome = s.replace(/[^a-z0-9]/g, "");
    
        let left = 0;
        let right = is_Palindrome.length - 1;
    
        while (left < right) {
            if (is_Palindrome[left] !== is_Palindrome[right]) {
                return false;
            }
            left++;
            right--;
        }
    
        return true;
    };

    
    //20 
    var isValid = function(s) {
    let stack=[];
    for(let i=0; i<s.length; ++i){
        if(s[i]==="(" || s[i]==="[" || s[i]==="{"){
            stack.push(s[i]);
        }
        else if ((s[i]===")" || s[i]==="]" || s[i]==="}")){
            let p=stack.pop();

             if((s[i]===')'&& p!='(')||
             (s[i]==='}'&& p!='{') ||
             (s[i]===']'&& p!='['))
             return false
             }
             }
    if(stack.length===0){
        return true;
    }
    else {
        return false;
    }
};





//88

var merge = function(nums1, m, nums2, n) {   
    let k=m+n-1;
    let i=m-1;
    let j=n-1;
    while(i>=0 && j>=0){
        if(nums1[i]>=nums2[j]){
            nums1[k]=nums1[i];
            i--;
        }
        else{
            nums1[k]=nums2[j];
            j--;
        }
        k--;
    }

     while(j>=0){
        nums1[k]=nums2[j];
        k--;
        j--;
     }   
        return nums1;
    }


    //912

    var sortArray = function(arr) {
        function _merge(arr, low, mid, high){
            const a=arr.slice(low, mid+1);
            const b=arr.slice(mid+1, high+1);
    
        let i=0; 
        let j=0; 
        let k=low;
    
            while(i<a.length && j<b.length){
                if(a[i]<b[j]){
                    arr[k++]=a[i++];
                }
                else{
                    arr[k++]=b[j++];
                }
            }
    
            while(i<a.length){
                arr[k++]=a[i++];
                }
            while(j<b.length){
                arr[k++]=b[j++];
            }
            return arr
        }
        function mergeSort(arr, low, high){
             let mid = Math.floor((low + high) / 2);
            if(low<high){
                mergeSort(arr, low, mid);
                mergeSort(arr, mid+1, high);
             _merge(arr, low, mid, high);
            }
        }
         mergeSort(arr, 0, arr.length - 1);
        return arr;
    };


    //75

    var sortColors = function(nums) {
        let max=Math.max(...nums);
        let arr=new Array(max+1).fill(0);
    
        for(let key of nums){
            arr[key]++;
        }
        for(let i=1; i<arr.length; ++i){
            arr[i]+=arr[i-1];
        }
    
        let sorted=[];
        for(let i=nums.length; i>=0; --i){
            sorted[arr[nums[i]]-1]=nums[i];
            arr[nums[i]]--;
        }
    
        for(let i=0; i<nums.length; ++i){
            nums[i]=sorted[i];
        } 
        return nums;
        
        };

        //1365
        var smallerNumbersThanCurrent = function(nums) {
            let max=Math.max(...nums);
            let arr=new Array(max+1).fill(0);
        
            for(let key of nums){
                arr[key]++;
            }
        
            for(let i=1; i<arr.length; ++i){
                arr[i]+=arr[i-1];
            }
            let result=[];
             for (let i=0; i<nums.length; ++i) {
                result.push(nums[i] === 0 ? 0 : arr[nums[i] - 1]);
            }
            return result;
        }

//169
var majorityElement = function(nums) {

    let obj={};

    for(let num of nums){
        obj[num]=(obj[num] || 0)+1
    }

       let maxCount = 0;
    let majority = null;

    for (let key in obj) {
        if (obj[key] > maxCount) {
            maxCount = obj[key];
            majority = key;
        }
    }

    return Number(majority);
};   


//121
var maxProfit = function(prices) {
    let min=prices[0];
    let maxprofit=0;

    for(let i=0; i<prices.length; ++i){
        if(prices[i]<min){
            min=prices[i];
        }
        else if(prices[i]-min>maxprofit){
            maxprofit=prices[i]-min;
        }
    }
    return maxprofit;
};

//66
var plusOne = function(digits) {

    for (let i = digits.length - 1; i >= 0; i--) {
          if (digits[i] < 9) {
              digits[i]++;
              return digits;
          }
          digits[i] = 0; 
      }
  
      digits.unshift(1);
      return digits;
  };

  //35  var searchInsert = function(nums, target) {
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

//11
var maxArea = function(height) {
    let left=0; 
    let right=height.length-1;
    let hash=0;
    let max=0;
    let s=0;

    for(let i=0; i<=height.length; ++i){
      hash=Math.min(height[left],height[right]);
        s=hash*(right-left);
        if(s >= max){
            max=s;
        }
        s=0;
        if(height[left]<height[right]){
            left++;
        }
        else{
            right--;
        }
    }
    return max;

    }

//8 -???????????????????/ MyAtoi


//168

var convertToTitle = function(columnNumber) {
    
    let str="";
    let arr=['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
        'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T',
        'U', 'V', 'W', 'X', 'Y', 'Z'];

        while(columnNumber>0){
            let i=(columnNumber-1)%26;
            str= arr[i]+str;
            columnNumber=Math.floor((columnNumber-1)/26);
        }

        return str;
};

//17
var letterCombinations = function(digits) {

    if(digits.length===0) return [];

    let count=0;
    let arr=[];
    let obj = {
        '2':'abc',
        '3':'def',
        '4':'ghi',
        '5':'jkl',
        '6':'mno',
        '7':'pqrs',
        '8':'tuv',
        '9':'wxyz',
    }
  for (let i = 0; i < digits.length; i++) {
        arr.push(digits[i]);
        count++;
    }

   
    const result = [];

    function backtrack(index, current) {
        if (index === count) {
            result.push(current);
            return;
        }
        const letters = obj[arr[index]];
        if (!letters) return; 
        for (let char of letters) {
            backtrack(index + 1, current + char);
        }
    }

    backtrack(0, "");
    return result;
};



//463
var islandPerimeter = function(grid) {
    let perimeter = 0;
    
      for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length; j++) {
          if (grid[i][j] === 1) { 
            if (i === 0 || grid[i - 1][j] === 0) perimeter++;
            if (i === grid.length - 1 || grid[i + 1][j] === 0) perimeter++;
            if (j === 0 || grid[i][j - 1] === 0) perimeter++;
            if (j === grid[i].length - 1 || grid[i][j + 1] === 0) perimeter++;
          }
        }
      }
    
      return perimeter;
    };

    //566
    var matrixReshape = function(mat, r, c) {
        let m = mat.length;
        let n = mat[0].length;
     
     
     if(m*n!=r*c) return mat;
        const newMatrix=[[]];
        let row=0;
     
        for(let i=0; i<m; ++i){
         for(let j=0; j<n; ++j){
             if(newMatrix[row].length===c){
                 row++;
                 newMatrix[row]=[];
                 }
                 newMatrix[row].push(mat[i][j]);
         }
        }
        return newMatrix;
     }

     //766
     var isToeplitzMatrix = function(matrix) {

        for(let i=0; i<matrix.length-1; ++i){
          for(let j=0; j<matrix[i].length-1; ++j){
              if(matrix[i][j]!==matrix[i+1][j+1]) { 
                  return false;
              }
              }
              }
              return true;
          }


//832
var flipAndInvertImage = function(image) {

    for (let i = 0; i < image.length; ++i) {
    let left = 0;
    let right = image[0].length - 1;
    while (left < right) {
        let tmp = image[i][left];
        image[i][left] = image[i][right];
        image[i][right] = tmp;
        left++;
        right--;
    }
}

for(let i=0; i<image.length; ++i){
    for(let j=0; j<image[0].length; ++j){
        if(image[i][j]===0){
            image[i][j]=1;
        }
        else if(image[i][j]===1){
            image[i][j]=0;
        }
    }
}
return image;
};
 

//136
var singleNumber = function(nums) {
    let res=nums[0];
    for(let i=1; i<nums.length; ++i){
        res^=nums[i];
    }
    return res;
};

//190

var reverseBits = function(n) {
    let result = 0;

    for (let i = 0; i < 32; i++) {
        result = (result << 1) | (n & 1); 
        n = n >>> 1;                      
    }

    return result >>> 0; 
};

//268
var missingNumber = function(nums) {
    let i = 0;
    
 while (i < nums.length) {
     const index = nums[i];
     if (nums[i] < nums.length && nums[i] !== nums[index]) {
         [nums[i], nums[index]] = [nums[index], nums[i]];
     } else {
         i++;
     }
 }

 for (let i = 0; i < nums.length; ++i) {
     if (nums[i] !== i) {
         return i;
     }
 }

 return nums.length;
};


//second version

var missingNumber = function(nums) {
    let max=Math.max(...nums);

    let arr=new Array(max+1).fill(null);

    for(let i=0; i<nums.length; ++i){
        arr[nums[i]]=nums[i];
    }

    for(let i=0; i<arr.length; ++i){
        if(arr[i]===null){
            return i;
        }
    }
     return max+1;
}


//338
var countBits = function(n) {
    let result = [];

 for (let i = 0; i <= n; ++i) {
     let count = 0;
     let num = i;
     while (num > 0) {
         if (num % 2 === 1) count++;
         num = Math.floor(num / 2);
     }
     result.push(count);
 }

 return result;
};


//387

var firstUniqChar = function(s) {
    let map={}

        for(let key of s){
            map[key]=(map[key] || 0)+1;
        }
        for(let i=0; i<s.length; ++i){
            if(map[s[i]]===1){
                return i
            }
        }
        return -1;
};

//2974
var numberGame = function(nums) {
    for (let i = 0; i < nums.length - 1; i++) {
          let minIndex = i;
          for (let j = i + 1; j < nums.length; j++) {
              if (nums[j] < nums[minIndex]) {
                  minIndex = j;
              }
          }
          [nums[i], nums[minIndex]] = [nums[minIndex], nums[i]];
      }
      for (let i = 0; i < nums.length; i += 2) {
          [nums[i + 1],nums[i]]=[nums[i], nums[i + 1]];
      }
  
      return nums;
  };
  
  //1832
var checkIfPangram = function(sentence) {                //Set-@ pahum e miayn unique arjeqner
    let set = new Set();

    for (let char of sentence) {
        if (char >= 'a' && char <= 'z') { 
            set.add(char);
        }
    }

    return set.size === 26;
};


//2520

var countDigits = function(num) {
    let count=0;
    let basicNum=num;
    while(num>0){
        let digit=num%10;
        if(basicNum%digit==0){
            count++;
        }
        num=Math.floor(num/10);
    }
    return count;
};

//2108
var firstPalindrome = function(words) { 
    for(let i=0; i<words.length; ++i){
        let reversed=words[i].split('').reverse().join('');
            if(words[i]===reversed){
                return words[i];
            }
    }
    return "";
};

//2798

var numberOfEmployeesWhoMetTarget = function(hours, target) {
    let count = 0;

    for (let i = 0; i < hours.length; i++) {
        if (hours[i] >= target) {
            count++;
        }
    }

    return count;
};

//2535
var differenceOfSum = function(nums) {
    let elemSum=0;
    let digitSum=0;
    let dif=0;

    for(let i=0; i<nums.length; ++i){
        elemSum+=nums[i];
    }
for(let i=0; i<nums.length; ++i){
    
    while(nums[i]>0){
        let digit=nums[i]%10;
        digitSum+=digit;
        nums[i]=Math.floor(nums[i]/10);
    }
}

return Math.abs(elemSum-digitSum);
};

//1486
var xorOperation = function(n, start) {
    let result=0;
    
    for(let i=0; i<n; ++i){
        let val=start+2*i;
        result^=val
    }
    
    return result;
};

//2-nd version
var xorOperation = function(n, start) {
    let nums=[];
    let result=0;
    
    for(let i=0; i<n; ++i){
        nums[i]=start+2*i;
        result^=nums[i]
    }
    
    return result;
};


//Linked List


//206

var reverseList = function(head) {
    let current=head;
    let prev=null

    while(current){
        let next=current.next;
        current.next=prev;
        prev=current;
        current=next
    }
    return prev;
};

//21
var mergeTwoLists = function(list1, list2) {

    let dummy = new ListNode(0);
    let current = dummy;

    if(!list1) return list2;
    if(!list2) return list1;

    while(list1 && list2){
        if(list1.val<=list2.val){
            current.next=list1;
            list1=list1.next;
            }
            else{
                current.next=list2;
                list2=list2.next;
            }
            current=current.next;
        if(list1){
            current.next=list1;
        }
        if(list2){
           current.next=list2;
        }   
        }
        return dummy.next;
};

//83
var deleteDuplicates = function(head) {
    if (!head) return null;
    let current = head;
    while(current && current.next){
        if(current.val===current.next.val){
            current.next=current.next.next;
        }
        else{
            current=current.next;
        }
    }
    return head;

};

//160
var getIntersectionNode = function(headA, headB) {
    if (!headA || !headB) return null;
 
     let pt1 = headA;
     let pt2 = headB;
 
     while (pt1 !== pt2) {
         pt1 = pt1 ? pt1.next : headB;
         pt2 = pt2 ? pt2.next : headA;
     }
 
     return pt1; 
 };

 //203

var removeElements = function(head, val) {
    let dummy= {val: 0, next: head};
    let current=dummy;
   
  while(current.next){
      if(current.next.val===val){
          current.next=current.next.next;
      }
      else{
      current = current.next;
      }
  }
  return dummy.next;
};  

//234
var isPalindrome = function(head) {
    if (!head) return true;
 
     let slow = head;
     let fast = head;
     while (fast && fast.next) {
         slow = slow.next;
         fast = fast.next.next;
     }
     let current = slow;
     let prev = null;
     while(current){
         let next=current.next;
         current.next=prev;
         prev=current;
         current=next
     }
      let left = head, right = prev;
     while (right) {
         if (left.val !== right.val) return false;
         left = left.next;
         right = right.next;
     }
     return true;
 };



 //2nd version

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
    

 
 //876
 var middleNode = function(head) {
    let slow=head;
    let fast=head;

    while(fast && fast.next){
        slow=slow.next; 
        fast=fast.next.next;
    }
    return slow;
}


//19
var removeNthFromEnd = function(head, n) {
    let current = head;
   let len = 0;

   while (current) {
       current = current.next;
       len++;
   } 
   if (len === n) {
       return head.next;
   }

   current = head;

   for (let i = 0; i < len - n - 1; i++) {
       current = current.next;
   }
       current.next = current.next.next;
   return head;
};


//2
var addTwoNumbers = function(l1, l2) {
    let dummy={next:null}
   let current=dummy; 
   let carry=0;
   while(l1 || l2 || carry){
       let v1=l1?l1.val:0;
       let v2=l2?l2.val:0;
       let sum=v1+v2+carry;
         carry=Math.floor(sum/10);
        current.next = { val: sum % 10, next: null };
     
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


//1290

var getDecimalValue = function(head) {
      let current = head;
    let len = 0;
    let sum = 0;

    while (current) {
        len++;
        current = current.next;
    }

    current = head;

    for (let i = len - 1; i >= 0; i--) { 
        sum += current.val * Math.pow(2, i);
        current = current.next;
    }

    return sum;
};

//second versiion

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




//61
var rotateRight = function(head, k) {
    if (!head || !head.next || k === 0) return head;
    let len = 1;
    let current = head;
    while (current.next) {
        current = current.next;
        len++;
    }
    current.next = head;
    k = k % len;
    let newTail = head;
    for (let i = 0; i < len - k - 1; i++) {
        newTail = newTail.next;
    }
    let newHead = newTail.next;
    newTail.next = null;
    return newHead;
};


//387
var firstUniqChar = function(s) {
    let map={}

    for(let i=0; i<s.length; ++i){
        map[s[i]]=(map[s[i]] ||0)+1;
    }

    for(let i=0; i<s.length; ++i){
        if(map[s[i]]===1){
            return i;
        }
    }

    return -1;
};

//987
var sortedSquares = function(nums) {
    let left = 0;
    let right = nums.length - 1;
    let result = new Array(nums.length);
    let i = nums.length - 1;
  
    while (left <= right) {
      let leftNum = nums[left] * nums[left];
      let rightNum = nums[right] * nums[right];
  
      if (leftNum > rightNum) {
        result[i--] = leftNum;
        left++;
      } else {
        result[i--] = rightNum;
        right--;
      }
    }
  
    return result;
  };
  


  //2652

  var sumOfMultiples = function(n) {
    let sum=0;
    for(let i=1; i<=n; ++i){
        if(i%3===0 || i%5===0 || i%7===0){
            sum+=i;
        }
    }
    return sum;
};

//2114

var mostWordsFound = function(sentences) {
    let maxWords=0;
   
      for(let sentence of sentences){
       let total=(sentence.split(' ')).length;
   
       if(total>maxWords){
           maxWords=total;
       }
      }
       return maxWords;
      };


      //3019

      var countKeyChanges = function(s) {
        let change=0;
        s=s.toLowerCase();
    
        for(let i=0; i<s.length-1; ++i){
            if(s[i]!=s[i+1]){
                change++;
            }
        }
        return change;
    };


    //1046
    //max heap
    ar lastStoneWeight = function(stones) {
        class MaxHeap {
      constructor() {
        this.heap = [];
      }
    
      _parent(i) { return Math.floor((i - 1) / 2); }
      _left(i) { return 2 * i + 1; }
      _right(i) { return 2 * i + 2; }
    
      _shiftUp(i) {
        while (i > 0) {
          let parent = this._parent(i);
          if (this.heap[i] > this.heap[parent]) { 
            [this.heap[i], this.heap[parent]] = [this.heap[parent], this.heap[i]];
            i = parent;
          } else break;
        }
      }
    
      _shiftDown(i) {
        const n = this.heap.length;
        while (true) {
          const left = this._left(i);
          const right = this._right(i);
          let largest = i;
    
          if (left < n && this.heap[left] > this.heap[largest]) largest = left;
          if (right < n && this.heap[right] > this.heap[largest]) largest = right;
    
          if (largest !== i) {
            [this.heap[i], this.heap[largest]] = [this.heap[largest], this.heap[i]];
            i = largest;
          } else break;
        }
      }
    
      push(x) {
        this.heap.push(x);
        this._shiftUp(this.heap.length - 1);
      }
    
      pop() {
        if (this.heap.length === 0) return null;
        const root = this.heap[0];
        const last = this.heap.pop();
        if (this.heap.length > 0) {
          this.heap[0] = last;
          this._shiftDown(0);
        }
        return root;
      }
    
      empty() {
        return this.heap.length === 0;
      }
    }
    
      const heap = new MaxHeap();
    
      for (let stone of stones) heap.push(stone);
    
      while (heap.heap.length > 1) {
        let y = heap.pop();
        let x = heap.pop();
    
        if (y !== x) {
          heap.push(y - x);
        }
      }
    
      return heap.empty() ? 0 : heap.pop();
    };
    

    //3024

    var triangleType = function(nums) {
        const[a,b,c]=nums;
    
        if(a+b<=c || a+c<=b || b+c<=a) return "none";
        if(a===b && b===c) return "equilateral";
        if(a===b || b===c || a===c) return "isosceles";
    
        return "scalene";
    };


    //2942

    var findWordsContaining = function(words, x) {
        let res=[];
        for(let i=0; i<words.length; ++i){
            for(let j=0;j<words[i].length; ++j){
                if(words[i][j]===x){
                    res.push(i);
                    break;
                }
            }
        }
        return res;
    };


    //2769
    var theMaximumAchievableX = function(num, t) {
        return num + 2 * t;
   };


   //1281
   var subtractProductAndSum = function(n) {
    let mulOfDigits=1;
    let sumOfDigits=0;
    let dif=0

    while(n>0){
        let digit=n%10;
        mulOfDigits*=digit;
        sumOfDigits+=digit;
        n=Math.floor(n/10);
    }
    dif=mulOfDigits-sumOfDigits;

    return dif;
    
};

//1672
var maximumWealth = function(accounts) {
    let max=0;
    let sum=0;
    for(let i=0; i<accounts.length; ++i){
        for(let j=0; j<accounts[i].length; ++j){
            sum+=accounts[i][j];
        }
        if(sum>max){
        max=sum;
        }
        sum=0;
    }
    return max;
};


//1550
var threeConsecutiveOdds = function(arr) {
    let count=0;
    for(let i=0; i<arr.length; ++i){
        if(arr[i]%2!==0){
        count++;
        if(count===3) {
            return true;
        }
    }
        else{
            count=0;
        }
}
    return false;
};


//682

var calPoints = function(operations) {
    let stack=[];

    for( let i=0; i<operations.length; ++i){
        let op=operations[i];

        if(op==="C"){
            stack.pop();
        }
        else if(op==="D"){
            let last=stack[stack.length-1];
            stack.push(last*2);
        }
        else if(op==="+"){
            stack.push(stack[stack.length-1]+stack[stack.length-2]);
        }
        else{
            stack.push(Number(op))
        }
    }
    let total=0;
    for(let i=0; i<stack.length; ++i){
        total+=stack[i];
        }
        return total;
};



//94-recursive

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


//iterative

var inorderTraversal = function(root) {
    if(!root) return [];
      let stack=[];
      let res=[];
    let current=root;
    while(current || stack.length){
      while(current){
          stack.push(current);
          current=current.left;
      }
      current=stack.pop();
      res.push(current.val);
  
      current=current.right;
    }
    return res;
  
  }

  //100
  var isSameTree = function(p, q) {
    let stack = [[p, q]];
 
     while (stack.length > 0) {
         const [node1, node2] = stack.pop();
 
         if (!node1 && !node2) continue;
         if (!node1 || !node2 || node1.val !== node2.val) return false;
 
         stack.push([node1.left, node2.left]);
         stack.push([node1.right, node2.right]);
     }
 
     return true;
 };

 //recursive
 var isSameTree = function(p, q) {
    if(!p && !q) return true;
    if(!p || !q) return false;
    if(p.val!==q.val) return false;
    
        return isSameTree(q.left, p.left)
        && isSameTree(q.right, p.right)
    }



    //101
    var isSymmetric = function(root) {
        function isMirror(t1,t2){
            if(!t1 && !t2) return true;
            if(!t1 || !t2) return false;
             if(t1.val !==t2.val) return false;
            
            return isMirror(t1.left, t2.right) && isMirror(t1.right, t2.left)
        }
        return isMirror(root.left, root.right)
    }

    // BFS  
    var isSymmetric = function(root) {
    if (!root) return true;

    let queue = [];
    queue.push(root.left);
    queue.push(root.right);

    while (queue.length > 0) {
        const t1 = queue.shift();
        const t2 = queue.shift();

        if (!t1 && !t2) continue;
        if (!t1 || !t2 || t1.val !== t2.val) return false;

        queue.push(t1.left);
        queue.push(t2.right);

        queue.push(t1.right);
        queue.push(t2.left);
    }
return true;
};


//144-recursive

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


//iterative
var preorderTraversal = function(root) {
    if (!root) return [];

    let stack = [];
    let res = [];
    let current = root;

    while (current || stack.length) {
        while (current) {
            res.push(current.val);
            stack.push(current);
            current = current.left;
        }
        current = stack.pop();
        current = current.right;
    }

    return res;
};


//145

var postorderTraversal = function(root) {
    if(!root) return [];
       let stack=[];
       let res=[];
     let current=root;
     let lastVisited=null;
 
     while(current || stack.length){
       while(current){
           stack.push(current);
           current=current.left;
       }
 
      let peek = stack[stack.length - 1];
      
         if (peek.right && lastVisited !== peek.right) {
             current = peek.right;
         } else {
             res.push(peek.val);
             lastVisited = stack.pop();
         }
     }
 
     return res;
 };

 //recursive

 var postorderTraversal = function(root) {
    let result=[];

     function traversal(node){
         if(!node) return;
        traversal(node.left);
        traversal(node.right);
        result.push(node.val)
     }
     traversal(root);"("
     return result;
 }

 //104
 var maxDepth = function(root) {
    if (root === null) return 0;
   const leftDepth = maxDepth(root.left);
   const rightDepth = maxDepth(root.right);
   return 1 + Math.max(leftDepth, rightDepth);
 };

 //   111

 
 var minDepth = function(root) {
    if (!root) return 0;

    let minleft = minDepth(root.left);
    let minright = minDepth(root.right);

    if (!root.left) return minright + 1;
    if (!root.right) return minleft + 1;

    return Math.min(minleft, minright) + 1;
};



//108
var sortedArrayToBST = function(nums) {
    if (nums.length === 0) return null;
  
    let mid = Math.floor(nums.length / 2);
  
    let root = {
      val: nums[mid],
      left: null,
      right: null
    };
  
    const leftPart = nums.slice(0, mid);
    const rightPart = nums.slice(mid + 1);
  
    root.left = sortedArrayToBST(leftPart);
    root.right = sortedArrayToBST(rightPart);
  
    return root;
  };

  
  //226
  var invertTree = function(root) {
    if (!root) return null;
let queue=[root];
let result=[];
while(queue.length){
    let size=queue.length; 
    for(let i=0; i<size; ++i){
        let node=queue.shift();

        let tmp=node.left;
        node.left=node.right;
        node.right=tmp;
        
        if(node.left) queue.push(node.left)
        if(node.right) queue.push(node.right)
    }
}
return root;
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


//501
var findMode = function(root) {
    if (!root) return [];

    let map = {};
    let maxCount = 0;

    function dfs(node) {
        if (!node) return;

        dfs(node.left);

        map[node.val] = (map[node.val] || 0) + 1;
        if (map[node.val] > maxCount) {
            maxCount = map[node.val];
        }

        dfs(node.right);
    }

    dfs(root);


    let result = [];
    for (let key in map) {
        if (map[key] === maxCount) {
            result.push(Number(key));
        }
    }

    return result;
};


//617
var mergeTrees = function(root1, root2) {
    if(!root1) return root2;
    if(!root2) return root1;

    let root={
        val: root1.val+root2.val,
        left: null,
        right:null

    }

    root.left=mergeTrees(root1.left, root2.left);
    root.right=mergeTrees(root1.right, root2.right);

    return root;
};


//572
var isSubtree = function(root, subRoot) {
    if (!root) return false;

    if (isSame(root, subRoot)) return true;

    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
};

function isSame(t1, t2) {
    if (!t1 && !t2) return true;
    if (!t1 || !t2) return false;
    if (t1.val !== t2.val) return false;

    return isSame(t1.left, t2.left) && isSame(t1.right, t2.right);
}
