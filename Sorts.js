//Bubble Sort Implementation

function bubbleSort(arr) {
    let n = arr.length;
    let swapped; // Flag to optimize the algorithm
  
    for (let i = 0; i < n - 1; i++) {
      swapped = false; // Reset swapped flag for each pass
      for (let j = 0; j < n - 1 - i; j++) {
        // Compare adjacent elements
        if (arr[j] > arr[j + 1]) {
          // Swap them if they are in the wrong order
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          swapped = true; // Set flag if a swap occurred
        }
      }
      // If no two elements were swapped in inner loop, array is sorted
      if (!swapped) {
        break;
      }
    }
    return arr;
  }
  
  // Example usage:
  // let unsortedArray = [5, 1, 4, 2, 8];
  // let sortedArray = bubbleSort(unsortedArray);
  // console.log(sortedArray); // Output: [1, 2, 4, 5, 8]
  
  // let anotherArray = [64, 34, 25, 12, 22, 11, 90];
  // let sortedAnotherArray = bubbleSort(anotherArray);
  // console.log(sortedAnotherArray); // Output: [11, 12, 22, 25, 34, 64, 90]





//Selection Sort Implementation 

function selectionSort(arr) {
    let n = arr.length;
  
    // Outer loop iterates through the array, considering each position as the potential start of the unsorted subarray.
    for (let i = 0; i < n - 1; i++) {
      // Assume the current position 'i' holds the minimum element's index.
      let min_idx = i;
  
      // Inner loop finds the actual minimum element in the unsorted subarray (from i+1 to the end).
      for (let j = i + 1; j < n; j++) {
        if (arr[j] < arr[min_idx]) {
          // Update min_idx if a smaller element is found.
          min_idx = j;
        }
      }
  
      // After finding the minimum element in the unsorted part, swap it with the element at the current position 'i'.
      // This effectively moves the minimum element to its correct sorted position.
      let temp = arr[i];
      arr[i] = arr[min_idx];
      arr[min_idx] = temp;
    }
    return arr; // Return the sorted array.
  }
  
  // Example usage:
  // const unsortedArray = [64, 25, 12, 22, 11];
  // console.log("Original array:", unsortedArray);
  // const sortedArray = selectionSort(unsortedArray);
  // console.log("Sorted array:", sortedArray);





//Insertion sort implementation

function insertionSort(arr) {
    const n = arr.length;
  
    // Start from the second element as the first element is considered sorted
    for (let i = 1; i < n; i++) {
      let currentElement = arr[i]; // The element to be inserted
      let j = i - 1; // Index of the last element in the sorted portion
  
      // Move elements of arr[0..i-1], that are greater than currentElement,
      // to one position ahead of their current position
      while (j >= 0 && arr[j] > currentElement) {
        arr[j + 1] = arr[j];
        j--;
      }
  
      // Place currentElement at its correct position in the sorted portion
      arr[j + 1] = currentElement;
    }
    return arr;
  }
  
  // Example usage:
  // const unsortedArray = [5,1,12,4,30,2];
  // const sortedArray = insertionSort(unsortedArray);
  // console.log(sortedArray); // Output: [0, 1, 3, 7, 18, 27, 42]






  //Counting sort implementation

  function countingSort(arr) {
    if (arr.length === 0) {
      return [];
    }
  
    // 1. Find the maximum element to determine the range
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] > max) {
        max = arr[i];
      }
    }
  
    // 2. Create a count array and initialize with zeros
    // The size of the count array will be max + 1
    const count = new Array(max + 1).fill(0);
  
    // 3. Store the frequency of each element in the count array
    for (let i = 0; i < arr.length; i++) {
      count[arr[i]]++;
    }
  
    // 4. Modify the count array to store cumulative sums
    // This helps in determining the correct positions in the output array
    for (let i = 1; i <= max; i++) {
      count[i] += count[i - 1];
    }
  
    // 5. Create an output array to store the sorted elements
    const output = new Array(arr.length);
  
    // 6. Iterate through the input array in reverse to maintain stability
    // Place elements into their correct positions in the output array
    for (let i = arr.length - 1; i >= 0; i--) {
      output[count[arr[i]] - 1] = arr[i];
      count[arr[i]]--; // Decrement the count after placing an element
    }
  
    return output;
  }
  
  // Example usage:
  // const unsortedArray = [4, 2, 2, 8, 3, 3, 1];
  // const sortedArray = countingSort(unsortedArray);
  // console.log(sortedArray); // Output: [1, 2, 2, 3, 3, 4, 8]



  //Merge_Sort Implementation

const merge_Sort=(arr, low, high) =>{
  if(low>=high) return;

  const mid=Math.floor((low+high)/2);
  merge_Sort(arr, low, mid);
  merge_Sort(arr, mid+1, high);
  merge(arr, low, mid, high);
}

const merge=(arr, low, mid, high)=>{
  const a1=arr.slice(low, mid+1);
  const a2=arr.slice(mid+1, high+1);

  let i=0;
  let j=0;
  let k=low;

  while(i<a1.length && j<a2.length){
    if(a1[i]<a2[j]){
      arr[k++]=a1[i++];
    }
    else{
      arr[k++]=a2[j++];
    }
  }
  while(i<a1.length){
    arr[k++]=a1[i++];
  }
  while(j<a2.length){
    arr[k++]=a2[j++];
  }
  
}

// const arr = [109,567,276,3636,3636];
// merge_Sort(arr, 0, arr.length-1) // [1, 2, 5, 5, 6, 9]
// console.log(arr)


//Quick Sort implementation
//Hoare partitioning

function partitionHoare(arr, low, high){
  const pivot=arr[low];
  let i=low-1;
  let j=high+1;

  while(i<j){
    do{
      i++;
    }
    while(arr[i]<pivot);
    do{
     j--;
    }
    while(arr[j]>pivot);

    if (i >= j) return j;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
function quickSortHoare(arr, low, high){
  if(low<high){
    const pi=partitionHoare(arr, low, high);
    quickSortHoare(arr, low, pi);
    quickSortHoare(arr, pi+1, high);
  }
}



Օրինակ օգտագործում
let arr = [10, 80, 30, 90, 40, 50, 70];
quickSortHoare(arr, 0, arr.length-1);
console.log(arr);  // Արդյունք՝ [10, 30, 40, 50, 70, 80, 90]

// Lomuto partitioning

function partitionLomuto(arr, low, high){
  const pivot=arr[high];
  let nextSmall=low;

  for(let i=low; i<high; ++i){
    if(arr[i]<pivot){
      [arr[i], arr[nextSmall]]=[arr[nextSmall], arr[i]];
      nextSmall++;
    }
  }
  [arr[nextSmall], arr[high]]=[arr[high], arr[nextSmall]];

return nextSmall;
}

function quickSortLomuto(arr, low, high){
  if(low<high){
    const pi=partitionLomuto(arr, low, high);
    quickSortLomuto(arr, low, pi-1);
    quickSortLomuto(arr, pi+1, high);
  }
}

Օրինակ օգտագործում
let arr = [10, 80, 30, 90, 40, 50, 70];
quickSortLomuto(arr, 0, arr.length-1);
console.log(arr);  // Արդյունք՝ [10, 30, 40, 50, 70, 80, 90]


//Median of Tree-in this case it is the hybrid of lomuto and median , we can it write with Hoare, too

function MedianOfTree(arr, low, high){
  let mid= Math.floor((low+high)/2)
  const a = arr[low], b = arr[mid], c = arr[high];

  if ((a > b) !== (a > c)) return low;
  else if ((b > a) !== (b > c)) return mid;
  else return high;
}


function partitionMed(arr, low, high){

  const medianIndex=MedianOfTree(arr, low, high);
  [arr[medianIndex], arr[high]] = [arr[high], arr[medianIndex]];

  const pivot=arr[high];
  let nextSmall=low;

  for(let i=low; i<high; ++i){
    if(arr[i]<pivot){
      [arr[i], arr[nextSmall]]=[arr[nextSmall], arr[i]];
      nextSmall++;
    }
  }
    [arr[nextSmall], arr[high]]=[arr[high], arr[nextSmall]];
    return nextSmall;
  }


function quickSortMed(arr, low, high){
  if(low<high){
    const pi=partitionMed(arr, low, high);
    quickSortMed(arr, low, pi-1);
    quickSortMed(arr, pi+1, high);
  }
}

//Օրինակ օգտագործում
let arr = [10, 80, 30, 90, 40, 50, 70];
quickSortMed(arr, 0, arr.length-1);
console.log(arr);  // Արդյունք՝ [10, 30, 40, 50, 70, 80, 90]


//const randomIndex = Math.floor(Math.random() * (high - low + 1)) + low;-for randomizedd-????????????














//Lists

//Singly List
class Node {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}

class SinglyList {
  #head = null;
  #size = 0;

  constructor(iterables) {
    if (iterables === undefined) return;
    if (iterables && typeof iterables[Symbol.iterator] !== 'function') {
      iterables = new Array(iterables);
    }
    for (const item of iterables) {
      this.push_back(item);
    }
  }

  push_back(value) {
    const n = new Node(value);

    if (!this.#head) {
      this.#head = n;
      ++this.#size;
      return;
    }

    let current = this.#head;
    while (current.next) {
      current = current.next;
    }
    current.next = n;
    ++this.#size;
  }

  push_front(value) {
    const n = new Node(value);
    n.next = this.#head;   // point to the previous first node
    this.#head = n;        // update head
    ++this.#size;
  }
}

// ✅ pop_front
pop_front() {
  if (!this.#head) throw new Error("List is empty");

  const value = this.#head.data;
  this.#head = this.#head.next;
  --this.#size;
  return value;
}

// ✅ pop_back
pop_back() {
  if (!this.#head) throw new Error("List is empty");

  // միայն մեկ էլեմենտ
  if (!this.#head.next) {
    const value = this.#head.data;
    this.#head = null;
    this.#size = 0;
    return value;
  }

  // անցնում ենք մինչև նախավերջին node-ը
  let current = this.#head;
  while (current.next.next) {
    current = current.next;
  }

  const value = current.next.data;
  current.next = null;
  --this.#size;
  return value;
}

// print() {
//   let str = '';

//   let current = this.#head;

//   while (current) {
//     str += current.data + '->';
//     current = current.next;
//   }
//   str += null;
//   console.log(str);
// }

_merge(left, right, cmp) {
  if (!left) return right;
  if (!right) return left;

  let dummy = new Node(null);

  let current = dummy;

  while (left && right) {
    if (cmp(left.data, right.data) <= 0) {
      current.next = left;
      left = left.next;
    } else {
      current.next = right;
      right = right.next;
    }
    current = current.next;
  }

  if (left) {
    current.next = left;
  }
  if (right) {
    current.next = right;
  }
  return dummy.next;
}
_merge_sort(head, cmp) {
  if (!head || !head.next) return head;

  let fast = head.next;
  let slow = head;

  while (fast && fast.next) {
    fast = fast.next.next;
    slow = slow.next;
  }

  let mid = slow.next;
  slow.next = null;

  const left = this._merge_sort(head, cmp);
  const right = this._merge_sort(mid, cmp);

  return this._merge(left, right, cmp);
}

sort(cmp = function (a, b) {
    return a - b;
  }) {
  if (this.#size < 2) return;
  this.#head = this._merge_sort(this.#head, cmp);
}


// Object.prototype.toString = function () {
//   return `{${this.name}:${this.age}}`;
// };
// const persons = [
//   { name: 'Bob', age: 32 },
//   { name: 'Alice', age: 12 },
//   { name: 'James', age: 24 },
//   { name: 'Tom', age: 41 },
//   { name: 'Ben', age: 5 },
// ];

// const ls = new SinglyList(persons);

// ls.print();

// ls.sort(function (a, b) {
//   return a.age - b.age;
// });
// ls.print();




//Doubly Linked List

class Node {
  constructor(data, next = null, prev = null) {
    this.data = data;
    this.next = next;
    this.prev = prev;
  }
}

class DoublyLinkedList {
  #head = null;
  #tail = null;
  #size = 0;

  #MAGIC_ZERO = 0;

  constructor(iterables) {
    if (iterables === undefined) return;

    if (iterables && typeof iterables[Symbol.iterator] !== 'function') {
      iterables = new Array(iterables);
    }
    for (const item of iterables) {
      this.push_back(item);
    }
  }

  size() {
    return this.#size;
  }

  isEmpty() {
    return this.#size === this.#MAGIC_ZERO;
  }
  clear() {
    this.#head = this.#tail = null;
    this.#size = 0;
  }

  push_front(value) {
    const n = new Node(value);

    if (!this.#size) {
      this.#tail = n;
    } else {
      n.next = this.#head;
      this.#head.prev = n;
    }
    this.#head = n;
    ++this.#size;
  }

  push_back(value) {
    const n = new Node(value);

    if (!this.#size) {
      this.#head = n;
      this.#tail = n;
    } else {
      n.prev = this.#tail;
      this.#tail.next = n;
    }
    this.#tail = n;
    ++this.#size;
  }

  pop_front() {
    if (!this.#size) {
      return null;
    }
    const n = this.#head.data;
    if (this.#size > 1) {
      this.#head = this.#head.next;
    } else {
      this.#head = this.#tail = null;
    }
    --this.#size;
    return n;
  }


  pop_back() {
    if (!this.#size) return null;
  
    const n = this.#tail.data; 
  
    if (this.#size >1) {
      this.#tail = this.#tail.prev;
      this.#tail.next = null;
    }
     else {
      this.#head = this.#tail = null;
    }
  
    --this.#size;
    return n;
  }
  

  front() {}
  back() {}

  at(index) {}

  insert(index, value) {}
  erase(index) {}
  remove(value, equals) {}
  reverse() {}

  sort() {
    if (this.#size < 2) return;
    this.#head = this._merge_sort(this.#head);
    let current=this.#head;
    while(current && current.next){
      current=current.next;
    }
    this.#tail=current;
  }

  _merge(left, right) {
    if (!left) return right;
    if (!right) return left;
  
    let dummy = new Node(0);
    let current = dummy;
  
    while (left && right) {
      if (left.data <= right.data) {
        current.next = left;
        left.prev = current;
        left = left.next;
      } else {
        current.next = right;
        right.prev = current;
        right = right.next;
      }
      current = current.next;
    }
  
    if (left) {
      current.next = left;
      left.prev = current;
    }
    if (right) {
      current.next = right;
      right.prev = current;
    }

    let head = dummy.next;
    if (head) head.prev = null;
    return head;
  }



  _merge_sort(head) {
    if (!head || !head.next) return head;
  
    let slow = head;
    let fast = head.next;
    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
    }
  
    let mid = slow.next;
    slow.next = null;   
    if (mid) mid.prev = null;
  
    let left = this._merge_sort(head);
    let right = this._merge_sort(mid);
  
    return this._merge(left, right);
  }


  print() {
    let current = this.#head;
    while (current) {
      console.log(current.data);
      current = current.next;
    }
  }
}

const list = new LinkedList([10, 5, 12, 53, 23, 4, 1, 8]);

list.sort();



//Dynamic Array-im tarberakov

class DynamicArray {
  constructor(initialCapacity = 4) {
    this.capacity = initialCapacity;
    this.size = 0;
    this.arr = new Array(this.capacity).fill(null);
  }

  _resize(newCapacity) {
    const newArr = new Array(newCapacity).fill(null);
    for (let i = 0; i < this.size; i++) {
      newArr[i] = this.arr[i];
    }
    this.arr = newArr;
    this.capacity = newCapacity;
  }

  push_back(value) {
    if (this.size === this.capacity) {
      this._resize(this.capacity * 2);
    }
    this.arr[this.size++] = value;
  }

  pop_back() {
    if (this.size === 0) throw new Error("Array is empty");
    const value = this.arr[--this.size];
    this.arr[this.size] = null;

    if (this.size > 0 && this.size <= this.capacity / 4) {
      this._resize(Math.floor(this.capacity / 2));
    }
    return value;
  }

  push_front(value) {
    if (this.size === this.capacity) {
      this._resize(this.capacity * 2);
    }

    // տեղաշարժում ենք բոլոր էլեմենտները աջ
    for (let i = this.size; i > 0; i--) {
      this.arr[i] = this.arr[i - 1];
    }

    this.arr[0] = value;
    this.size++;
  }

  pop_front() {
    if (this.size === 0) throw new Error("Array is empty");
    const value = this.arr[0];

    // բոլոր էլեմենտները ձախ ենք բերում
    for (let i = 0; i < this.size - 1; i++) {
      this.arr[i] = this.arr[i + 1];
    }

    this.size--;
    this.arr[this.size] = null;

    if (this.size > 0 && this.size <= this.capacity / 4) {
      this._resize(Math.floor(this.capacity / 2));
    }

    return value;
  }

  print() {
    console.log(this.arr.slice(0, this.size));
  }
}

erase(index) {
  if (index < 0 || index >= this.size) throw new Error("Index out of range");

  // տեղաշարժում ենք աջ կողմի էլեմենտները ձախ
  for (let i = index; i < this.size - 1; i++) {
    this.arr[i] = this.arr[i + 1];
  }

  this.size--;
  this.arr[this.size] = null;
}


//Dynamic Array
class DArray {
  #size = 0;
  #capacity = 0;
  #arr = null;
  #CAP_EXPONENT = 2;

  constructor(cap) {
    if (cap <= 0) return;
    this.#capacity = cap;
    this.#arr = new Uint32Array(cap);
  }

  resize(new_cap, fill = 0) {
    const tmp = new Uint32Array(new_cap);
    for (let i = 0; i < this.#size; ++i) {
      tmp[i] = this.#arr[i];
    }

    for (let i = this.#size; i < new_cap; ++i) {
      tmp[i] = fill;
    }
    this.#capacity = new_cap;

    this.#arr = tmp;
  }

  push_back(elem) {
    if (this.#size === this.#capacity) {
      this.resize(this.#capacity * this.#CAP_EXPONENT);
    }
    this.#arr[this.#size++] = elem;
  }

  at(index) {
    if (index < 0 || index >= this.#size) {
      throw new Error('Out of range');
    }
    return this.#arr[index];
  }

  // erase(pos) {
  //   if (pos < 0 || pos >= this.#size) {
  //     throw new Error('Out of range');
  //   }
  //   const tmp = new Uint32Array(this.#capacity);
  //   let j = 0;
  //   for (let i = 0; i < this.#size; ++i) {
  //     if (i !== pos) {
  //       tmp[j++] = this.#arr[i];
  //     }
  //   }
  //   this.#arr = tmp;
  //   this.#size--;
  // }

  erase(pos) {
    if (pos < 0 || pos >= this.#size) {
      throw new Error('Out of range');
    }

    for (let i = pos; i < this.#size - 1; ++i) {
      this.#arr[i] = this.#arr[i + 1];
    }
    this.#size--;
  }
  [Symbol.iterator]() {
    const collection = this.#arr;
    const collection_length = this.#size;
    let index = 0;
    return {
      next() {
        if (index < collection_length) {
          return {
            value: collection[index++],
            done: false,
          };
        }
        return { value: undefined, done: true };
      },
    };
  }
}

const arr = new DArray(5);
arr.push_back(4);
arr.push_back(10);
arr.push_back(3);
arr.push_back(4);
arr.push_back(5);
arr.push_back(20);

console.log(...arr);


console.log(...arr);


//Deque

class Deque {
  #map = null;
  constructor(initialBucket = 4, initialBlockSize = 8) {
    if (initialBucket < 2) {
      throw new Error('Needed at least 2 buckets');
    }
    const mid = Math.floor(initialBucket / 2);
    this.#map = new Array(initialBucket).fill(null);
    this.blockSize = initialBlockSize;
    this.headBlock = mid - 1;
    this.headIndex = initialBlockSize - 1;
    this.tailBlock = mid;
    this.tailIndex = 0;
    this.size = 0;
  }


  //  // helper
  _copy_pos(b, i) {
    return { block: b, index: i };
  }

  _ensureBucketExists(block) {
    const bucket = this.#map[block];
    if (!bucket) {
      this.#map[block] = new Array(this.blockSize).fill(null);
    }
  }


  _write(p, value) {
    this._ensureBucketExists(p.block);
    this.#map[p.block][p.index] = value;
  }
  _read(p) {
    this._ensureBucketExists(p.block);
    return this.#map[p.block][p.index];
  }

  _resize() {
    const old = this.#map;
    const newLength = old.length * 2;

    const next = new Array(newLength).fill(null);
    const offset = Math.floor((newLength - old.length) / 2);

    for (let i = 0; i < old.length; ++i) {
      next[i + offset] = old[i];
    }
    this.#map = next;
    this.headBlock += offset;
    this.tailBlock += offset;
    return offset;
  }

  _inc(p) {
    if (p.index === this.blockSize - 1) {
      if (p.block > this.#map.length - 1) {
        const offset = this._resize();
        p.block += offset;
      }
      ++p.block;
      p.index = 0;
    } else {
      ++p.index;
    }
  }
  _dec(p) {
    if (p.index === 0) {
      if (p.block === 0) {
        const offset = this._resize();
        p.block += offset;
      }
      --p.block;
      p.index = this.blockSize - 1;
    } else {
      --p.index;
    }
  }

  push_back(value) {
    const p = this._copy_pos(this.tailBlock, this.tailIndex);
    this._write(p, value);
    this._inc(p);
    this.tailBlock = p.block;
    this.tailIndex = p.index;
    ++this.size;
  }

  push_front(value) {
    const p = this._copy_pos(this.headBlock, this.headIndex);
    this._write(p, value);
    this._dec(p);
    this.headBlock = p.block;
    this.headIndex = p.index;
    ++this.size;
  }


  pop_back() {
    if (this.size === 0) throw new Error("Deque is empty");

    // Քայլում ենք tail-ից մեկ քայլ հետ
    const p = this._copy_pos(this.tailBlock, this.tailIndex);
    this._dec(p); // գնում ենք վերջին value-ի դիրք

    const value = this._read(p); // կարդում ենք արժեքը
    this._write(p, null);        // մաքրում ենք բջիջը

    this.tailBlock = p.block;
    this.tailIndex = p.index;

    --this.size;
    return value; // վերադարձնում ենք հանված արժեքը
  }


  pop_front() {
    if (this.size === 0) throw new Error("Deque is empty");

    // Քայլում ենք head-ից մեկ քայլ առաջ
    const p = this._copy_pos(this.headBlock, this.headIndex);
    this._inc(p); // գնում ենք հաջորդ value-ի դիրք (առաջին արժեքը)

    const value = this._read(p); // կարդում ենք արժեքը
    this._write(p, null);        // մաքրում ենք բջիջը

    this.headBlock = p.block;
    this.headIndex = p.index;

    --this.size;
    return value; // վերադարձնում ենք հանված արժեքը
  }


    _front() {
      const p = this._copy_pos(this.headBlock, this.headIndex);
      this._inc(p);
  
      // arithmetic
    }
  
    // interface
  
    at(index) {
      if (index < 0 || index >= this.size) throw new Error();
  
      const { block, p_index } = this._copy_pos(this.headBlock, this.headIndex);
      p_index++;
  
      p_index += index;
      while (p_index >= this.blockSize) {
        p_index-= this.blockSize;
        block++;
      }
    
      // եթե տվյալ block դեռ գոյություն չունի՝ ստեղծում ենք
      this._ensureBucketExists(block);
    
      // վերադարձնում ենք արժեքը տվյալ տեղից
      return this.#map[block][p_inde];
    }




    // visualize() {
    //   for (let i = 0; i < this.#map.length; ++i) {
    //     const bucket = this.#map[i];
    //     if (!bucket) continue;
  
    //     const display = bucket
    //       .map((elem) => (elem === null ? '.' : elem))
    //       .join(' ');
    //     console.log(`Bucket_${i}: [ ${display}]`);
    //   }
    // }
    [Symbol.iterator]() {}
  }
  const dq = new Deque();
  
  try {
    for (let i = 0; i < 6; ++i) {
      dq.push_back(i + 1);
    }
  
    for (let i = 0; i < 6; ++i) {
      dq.push_front(i + 1);
    }
  } catch (err) {
    console.log(err.message);
  }
  dq.visualize();
  dq.at();



  //Queue

  class Queue {
    #capacity = null;
    #buffer = null;
    #front = null;
    #rear = null;
    #size = null;
    constructor(capacity = 8) {
      this.#buffer = new Array(capacity);
      this.#capacity = capacity;
      this.#front = 0;
      this.#rear = 0;
      this.#size = 0;
    }
  
    isEmpty() {
      return this.#size === 0;
    }
  
    isFull() {
      return this.#size === this.#capacity;
    }
  
    enqueue(value) {
      if (this.isFull()) throw new Error('Queue is full');
      this.#buffer[this.#rear] = value;
      this.#rear = (this.#rear + 1) % this.#capacity;
      ++this.#size;
    }
  
    dequeue() {
      const value = this.#buffer[this.#front];
      this.#buffer[this.#front] = null;
      this.#front = (this.#front + 1) % this.#capacity;
      --this.#size;
      return value;
    }
  
    size() {
      return this.#size;
    }
    // print() {
    //   let out = '';
  
    //   for (let i = 0; i < this.#size; ++i) {
    //     const index = (this.#front + i) % this.#capacity;
    //     out += this.#buffer[index];
    //     out += i === this.#size - 1 ? '' : '->';
    //   }
    //   console.log(out);
    // }
  }
  
  {
  module.exports = Queue;

}


// Priority Queue/Heap


//MinHeap

class PriorityQueue {
  constructor() {
    this.heap = [];
  }

  // helpers
  _parent(i) {
    return Math.floor((i - 1) / 2);
  }

  _left(i) {
    return 2 * i + 1;
  }

  _right(i) {
    return 2 * i + 2;
  }

  _shiftUp(i) {                        //push anenq, bardzracnum e tare verev
    while (i > 0) {
      let parent = this._parent(i);
      if (this.heap[i] < this.heap[parent]) {
        [this.heap[i], this.heap[parent]] = [this.heap[parent], this.heap[i]];
        i = parent;
      } else {
        break;
      }
    }
  }

  _shiftDown(i) {               //pop aneluc, xaxtvum e, tarre ijacnum e nerqev
    const n = this.heap.length;

    while (true) {
      const left = this._left(i);
      const right = this._right(i);

      let smallest = i;

      if (i < n && this.heap[left] < this.heap[right]) smallest = left;
      if (i < n && this.heap[right] < this.heap[left]) smallest = right;
          
      if (i != smallest) {
        [this.heap[i], this.heap[smallest]] = [this.heap[smallest],this.heap[i]];
        i = smallest;
      } else {
        break;
      }
    }
  }

  // interfaces

  size() {
    return this.heap.length;
  }
  empty() {
    return this.heap.length === 0;
  }

  push(elem) {
    this.heap.push(elem);

    this._shiftUp(this.heap.length - 1);
  }

  peek() {
    return this.heap[0];
  }

  pop() {
    if (this.empty()) {
      throw new Error('Underflow');
    }

    const root = this.heap[0];
    const last = this.heap.pop();

    if (!this.empty()) {
      this.heap[0] = last;
      this._shiftDown(0);
    }

    return root;
  }

  // print() {
  //   console.log(`[${this.heap}]`);
  // }
}

const pq = new PriorityQueue();

pq.push(30);
pq.push(20);
pq.push(15);
pq.push(12);
pq.push(10);
pq.push(8);
pq.push(16);

pq.print();

let r = pq.pop();

console.log('root is: ', r);

pq.print();

r = pq.pop();

console.log('root is: ', r);

pq.print();

r = pq.pop();

console.log('root is: ', r);

pq.print();

r = pq.pop();

console.log('root is: ', r);

pq.print();

r = pq.pop();

console.log('root is: ', r);

pq.print();



//BST 

class TreeNode {
  constructor(data = 0) {
    this.left = null;
    this.right = null;
    this.data = data;
  }
}

class BST {
  constructor() {
    this.root = null;
  }

  /* ---------------- Recursive helper ---------------- */
  _insert(node, data) {
    if (node === null) {
      return new TreeNode(data);
    }
    if (data < node.data) {
      node.left = this._insert(node.left, data);
    }
    // Go right
    else if (data > node.data) {
      node.right = this._insert(node.right, data);
    }
    return node;
  }



  /* ---------------- Public API ---------------- */

  add_recursive(data) {
    this.root = this._insert(this.root, data);
    return;
  }     //redcursive add-n e nuyn


  add(data) {
    if (!this.root) {
      this.root = new TreeNode(data);
      return true;
    }
    let cur = this.root;
   while (true) {
      if (data < cur.data) {
        if (!cur.left) {
          cur.left = new TreeNode(data);
          return true;
        }
        cur = cur.left;
      } else if (data > cur.data) {
        if (!cur.right) {
          cur.right = new TreeNode(data);
          return true;
        }
        cur = cur.right;
      } else {
        return false;
      }
    }
  }


  get_height() {
    if (!this.root) return 0;
    let height = 0;
    const q = new Queue(this.root);

    while (!q.isEmpty()) {
      const levelSize = q.size();
      height++;
      for (let i = 0; i < levelSize; i++) {
        const node = q.dequeue();
        if (node.left) q.enqueue(node.left);
        if (node.right) q.enqueue(node.right);
      }
    }
    return height;
  }

//recursive
  get_height(node = this.root) {
    if (!node) return 0;
  
    const leftHeight = this.get_height(node.left);
    const rightHeight = this.get_height(node.right);
  
    return Math.max(leftHeight, rightHeight) + 1;
  }



  remove(key) {
    this.root = this._remove(this.root, key);
  }

  _remove(node, key) {
    if (!node) return node;

    if (key < node.data) {
      node.left = this._remove(node.left, key);
    } else if (key > node.data) {
      node.right = this._remove(node.right, key);
    } else {
if (!node.right) {
        return node.left;
      } else if (!node.left) {
        return node.right;
      } else {
        const min = this._find_min(node.right);
        this.remove(min.data);
        node.data = min.data;
      }
    }
    return node;
  }

  _find_min(node) {
    while (node && node.left) {
      node = node.left;
    }
    return node;
  }

  search(val) {
    let current = this.root;
  
    while (current) {
      if (val === current.data) {
        return true;  // գտանք արժեքը
      } 
      else if (val < current.data) {
        current = current.left;  // փոքր արժեք → գնում ենք ձախ
      } 
      else {
        current = current.right; // մեծ արժեք → գնում ենք աջ
      }
    }
  
    return false; // մինչև վերջ գնացինք՝ չգտանք
  }
  


//levelorder-im tarberakov

  var levelOrder = function(root) { 
    const queue = [root];
    const result = [];
  
    if (!root) return [];
  
    while (queue.length > 0) {
      let size = queue.length;  // քանի node կա այս մակարդակում
      let arr = [];             // պահելու ենք այս մակարդակի արժեքները
  
      for (let i = 0; i < size; i++) {
        const node = queue.shift(); // հանում ենք հերթից
        arr.push(node.val);         // պահում ենք արժեքը
        
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
  
      result.push(arr);  // ավելացնում ենք տվյալ մակարդակը ընդհանուր արդյունքին
    }
  
    return result;
  };

  

  level_order() {
    if (!this.root) return;
    const q = new Queue(1000);
    let out = '';
    q.enqueue(this.root);

    while (!q.isEmpty()) {
      const level = q.size();
      for (let i = 0; i < level; ++i) {
        const node = q.dequeue();
        out += node.data + ' ';
        if (node.left) q.enqueue(node.left);
        if (node.right) q.enqueue(node.right);
      }
    }
    console.log(out);
  }


   // left-root-right-iterative
  inorder() {
    if (!this.root) return;
    let current = this.root;
    const stack = [];
    let out = '';

    while (current || stack.length) {
      while (current) {
        stack.push(current);
        current = current.left;
      }
      current = stack.pop();
      out += current.data + ' ';
      current = current.right;
    } 
    console.log(out);
  }


  inorder() {
    const arr = [];
    this._inorder(this.root, arr);

    console.log(arr);
  }

  _inorder(node, arr) {
    if (!node) return;
    this._inorder(node.left, arr);
    arr.push(node.data);
    this._inorder(node.right, arr);
  }


  postorder() {
    if (!this.root) return;
  
    const stack = [this.root];
    const outStack = []; // երկրորդ stack՝ արդյունքի համար
  
    while (stack.length) {
      const node = stack.pop();
      outStack.push(node); // node-ը հետո կավելացնենք արդյունքի մեջ
  
      if (node.left) stack.push(node.left);
      if (node.right) stack.push(node.right);
    }
  
    let out = '';
    while (outStack.length) {
      const node = outStack.pop(); // հակառակ հերթով դուրս ենք բերում
      out += node.data + ' ';
    }
  
    console.log(out);
  }

  
  // root-left-right
  preorder() {
    if (!this.root) return;
    const stack = [this.root];
    let out = '';

    while (stack.length) {
      const node = stack.pop();
      out += node.data + ' ';
      if (node.right) stack.push(node.right);
      if (node.left) stack.push(node.left);
    }

    console.log(out);
  }

  // left-right-root
  postorder() {}
}



const bst = new BST();

[50, 30, 70, 20, 40, 60, 80, 35, 45, 55, 65].forEach((v) => bst.add(v));
// console.log('Level order: ');
// bst.level_order();
// console.log('Inorder order: ');
// bst.inorder();

// console.log('Prorder order: ');
// bst.preorder();

bst.level_order();
bst.remove(35);
bst.level_order();
bst.remove(45);
bst.level_order();
bst.add(10);
bst.remove(20);
bst.level_order();

bst.remove(50);
bst.level_order();