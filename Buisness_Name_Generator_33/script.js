/* Create a business name generator by combining list of adjectives and shop name and another word


Adjectives:
Crazy 
Amazing
Fire 

Shop Name:
Engine
Foods
Garments

Another Word:
Bros
Limited
Hub



*/

// const business_name_1 = ["Crazy","Amazing","Fire"]
// const random_index_1 = Math.floor(Math.random() * business_name_1.length)

// const business_name_2 = ["Engine","Foods","Garmments"]
// const random_index_2 = Math.floor(Math.random() * business_name_2.length)

// const business_name_3 = ["Bros","Limited","Hub"]
// const random_index_3 = Math.floor(Math.random() * business_name_3.length)

// console.log(`Buisness name : ${business_name_1[random_index_1]} ${business_name_2[random_index_2]} ${business_name_3[random_index_3]}`)

// ********* The above code is repetetive without function**************//


function wordlist(words){
    const random_index = Math.floor(Math.random() * words.length)
    return words[random_index];
}

const Adjectives = ["Amazing","Crazy",'Fire']
const Shops = ["Engine","Foods","Garments"]
const suffixes = ["Bros","Limited","Hub"]

console.log(`Buisness Name : ${wordlist(Adjectives)} ${wordlist(Shops)} ${wordlist(suffixes)}`)