# JavaScript Interview Notes

## Contents
1. [JavaScript Basics](#1-javascript-basics)
2. [Primitive Types](#2-primitive-types)
3. [Reference Types](#3-reference-types)
4. [Array Methods](#4-array-methods)
5. [Functions](#5-functions)
6. [Hoisting and the TDZ](#6-hoisting-and-the-temporal-dead-zone)
7. [Quick Revision](#7-quick-revision)

---

## 1. JavaScript Basics

**Definition:** JavaScript is a dynamically typed language, first built for web browsers and now also used on servers.

### Engines

| Environment | Engine |
|---|---|
| Chrome | V8 |
| Edge (current) | V8 |
| Edge (legacy) | Chakra |
| Firefox | SpiderMonkey |
| Safari | JavaScriptCore |

**Node.js** is a JavaScript runtime built on the V8 engine, which is written in C++.

### Dynamic typing

```javascript
let value = 10;
console.log(typeof value);
value = "ten";
console.log(typeof value);
```

**Output:**
```
number
string
```

**Interview point:** In JavaScript, types belong to values, not to variables.

**Common mistake:** Calling Node.js a language or a framework. It is a runtime.

---

## 2. Primitive Types

**Definition:** Primitives are basic, immutable values.

There are seven: `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol` and `null`.

### Copy by value

```javascript
let a = 10;
let b = a;   // the value is copied
b = 20;
console.log(a);
console.log(b);
```

**Output:**
```
10
20
```

### Immutability

```javascript
let name = "naren";
name.toUpperCase();
console.log(name);
console.log(name.toUpperCase());
```

**Output:**
```
naren
NAREN
```

**Interview points**
- String operations return new strings.
- `typeof null` returns `"object"`. This is a long-standing bug in the language.

**Common mistake:** Thinking "immutable" means the variable cannot be reassigned. The *value* cannot change, but a `let` variable can point to a new one.

---

## 3. Reference Types

**Definition:** Objects, arrays and functions. A variable holds a reference to them, not a separate copy.

### Objects

```javascript
const course = {
  title: "naren",   // use ':' and ',' (not '=')
  id: 5
};

console.log(course.title);           // dot notation
console.log(course["id"]);           // bracket notation
console.log(course["description"]);  // missing property
```

**Output:**
```
naren
5
undefined
```

### Shared references

```javascript
const first = { id: 1 };
const second = first;
second.id = 2;
console.log(first.id);
```

**Output:**
```
2
```

### Arrays

```javascript
const courses = ["c", "java", 6, true];  // mixed types are allowed
courses.push("dsa");                     // size is dynamic
console.log(courses.length);
console.log(typeof courses);
console.log(Array.isArray(courses));
```

**Output:**
```
5
object
true
```

**Interview points**
- Use bracket notation when the property name is in a variable.
- JavaScript always passes by value. For objects, that value is a reference.
- `const` prevents reassignment, not mutation.

**Common mistakes**
- Using `typeof` to check for an array. Use `Array.isArray()`.
- Expecting `second = first` to copy an object. Use `{ ...first }` for a shallow copy.

---

## 4. Array Methods

```javascript
const numbers = [1, 2, 3, 4];

console.log(numbers.map(n => n * 2));
console.log(numbers.filter(n => n % 2 === 0));
console.log(numbers.reduce((sum, n) => sum + n, 0));
console.log(numbers.find(n => n > 2));
console.log(numbers);
```

**Output:**
```
[ 2, 4, 6, 8 ]
[ 2, 4 ]
10
3
[ 1, 2, 3, 4 ]
```

**Interview point:** `map`, `filter`, `reduce` and `find` don't change the original array by themselves. `push`, `pop`, `splice` and `sort` do.

**Common mistake:** Using `map` when you don't need the returned array. Use `forEach`.

---

## 5. Functions

**Definition:** A reusable block of code that can take inputs and return a result.

```javascript
function createCourse(courseName) {
  console.log("creating " + courseName);
}

createCourse("Dsa");
```

**Output:**
```
creating Dsa
```

**Interview point:** Functions are first-class values. They can be stored, passed as arguments and returned.

**Common mistake:** Forgetting `return`, which makes the function return `undefined`.

---

## 6. Hoisting and the Temporal Dead Zone

**Hoisting:** Declarations are registered in their scope before the code runs.

### Function declarations

```javascript
greet();

function greet() {
  console.log("hello");
}
```

**Output:**
```
hello
```

### `var`

```javascript
console.log(a);
var a = 10;
console.log(a);
```

**Output:**
```
undefined
10
```

JavaScript treats it like this:

```javascript
var a;            // declaration is hoisted
console.log(a);   // undefined
a = 10;           // assignment stays in place
console.log(a);   // 10
```

### `let` and `const`

**Temporal Dead Zone (TDZ):** The period from entering the scope until the declaration line runs. Accessing the variable then throws an error.

```javascript
// TDZ for b starts at the top of this scope
console.log(b);   // throws
let b = 10;       // TDZ ends here
```

**Output:**
```
ReferenceError: Cannot access 'b' before initialization
```

### Function expressions

```javascript
sayHi();
var sayHi = function () {
  console.log("hi");
};
```

**Output:**
```
TypeError: sayHi is not a function

What is Happening in the Background..?
      There is a Difference between function declaration and function Expression (var)
      Functional Declarations are fully hoisted..but functional expressions are not fully hoisted
      the declaration is hoisted and intialized with undefined
      Like this
       var sayhi=undefined;

      when you do sayhi() --->  undefined is not a function.
```

**Interview point:** `let` and `const` are hoisted too, but they stay uninitialized until their declaration runs.

**Common mistakes**
- Saying `let` and `const` are not hoisted.
- Assuming function expressions and arrow functions hoist like function declarations.

---

## 7. Quick Revision

| Keyword | Scope | Reassign | Redeclare | Before declaration |
|---|---|---|---|---|
| `var` | Function or global | Yes | Yes | `undefined` |
| `let` | Block | Yes | No | `ReferenceError` |
| `const` | Block | No | No | `ReferenceError` |