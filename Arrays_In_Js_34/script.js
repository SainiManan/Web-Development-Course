const arr = [1,2,3,4,5]


//For loop
for (let index = 0; index < arr.length; index++) {
    const element = arr[index];
    console.log(element)
}



//For in Loop
const obj = {
    a : 10,
    b : 20,
    c : 30
}

for (const key in obj) {
    if (!Object.hasOwn(obj, key)) continue;
    
    const element = obj[key];
    
    console.log(element)
}


//For each Loop

arr.forEach(element => {
   console.log(element) 
});


//Map function

const arr1 = [10,20,30,40,50]

const newarr = arr1.map(element =>{
    return element*element;
})

console.log(newarr)

for (let index = 0; index < newarr.length; index++) {
    const element = newarr[index];
    console.log(element)
}


//Filter Function

const arr2 = [4,6,8,10,12]

const GreaterThanSeven = (element) =>{
    if (element > 7){
        return true
    }
    return false
}

console.log(arr2.filter(GreaterThanSeven))


//Buiseness Name Generator

const Adjectives = ["Amazing","Crazy",'Fire']
const Shops = ["Engine","Foods","Garments"]
const suffixes = ["Bros","Limited","Hub"]

const Buisness_name_generator = (element) =>{
    const randomindex = Math.floor(Math.random() * element.length)
    return element[randomindex]
}

console.log(`Buisness Name : ${Buisness_name_generator(Adjectives)} ${Buisness_name_generator(Shops)} ${Buisness_name_generator(suffixes)}`)