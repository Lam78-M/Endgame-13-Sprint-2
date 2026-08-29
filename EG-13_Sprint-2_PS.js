// ==========================================
// 1. Reverse a String
// ==========================================


function reverseString(str) {
 
  return str.split("").reverse().join("");
}



// ==========================================
// 2. Find Maximum
// ==========================================


function findMax(nums) {  let max = nums[0];
  
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > max) {
      max = nums[i];
    }
  }


  return max;
}




// ==========================================
// 3. Check for Palindrome
// ==========================================


function isPalindrome(str) {

  const reversed = str.split("").reverse().join("");

  return str === reversed;
}


// ==========================================
// 4. Sum Array Elements
// ==========================================


function sumArray(nums) {

  let sum = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
  }

  return sum;
}



// ==========================================
// 5. Count Vowels
// ==========================================

function countVowels(str) {

  const vowels = "aeiou";

  let count = 0;

  str = str.toLowerCase();
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}


// ==========================================
// 6. Two Sum
// ==========================================


function twoSum(nums, target) {

  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {

    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}



// ==========================================
// 7. Flatten a Nested Array
// ==========================================


function flattenArray(arr) {
  // Create an empty array to store flattened values.
  const result = [];

  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenArray(item));
    } else {
   
      result.push(item);
    }
  }
  return result;
}




// ==========================================
// 8. Group Anagrams
// ==========================================


function groupAnagrams(strs) {

  const groups = new Map();

  for (const str of strs) {
   
    const key = str.split("").sort().join("");

    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(str);
  }

  return Array.from(groups.values());
}




// ==========================================
// 9. Longest Substring Without Repeating Characters
// ==========================================


function lengthOfLongestSubstring(s) {

  const seen = new Map();

  // Left side of our sliding window.
  let left = 0;

  // Store the maximum length found.
  let maxLength = 0;

  // Move the right side through the string.
  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    // If the character already exists inside
    // the current window, move the left pointer.
    if (seen.has(char) && seen.get(char) >= left) {
      left = seen.get(char) + 1;
    }
    seen.set(char, right);
    const currentLength = right - left + 1;
    maxLength = Math.max(maxLength, currentLength);
  }


  return maxLength;
}



// ==========================================
// 10. Deep Clone an Object
// ==========================================


function deepClone(obj) {

  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  const clone = {};

  for (const key in obj) {

    clone[key] = deepClone(obj[key]);
  }

  return clone;
}



