//My world: Kamara / Kamara is a fictional island and country from an indie series my friends and I have been developing for a few years now (the current title we use for it is "Camera Verse" but this doesn't align well with the most recent version of the story, so this is subject to change). 

//Part 1
const heroes = [ ]
heroes[0] = "Cameron"
heroes.push ("Mjes")
heroes.unshift ("Dr. Hidey")
console.log(heroes[1])
heroes.pop()
heroes.shift()
console.log(heroes)

//Part Two
const groupOne = ["Sofie Mysters", "Jessica Mysters", "Vauch"]
const groupTwo = ["Johnathan", "Reza"]

const worldRoster = groupOne.concat (groupTwo)
console.log(worldRoster)
console.log(worldRoster.slice(2, 4))

//Part Three
const worldItems = [{name: "Humans" , ability: "None" , planet: "Earth"}, {name: "Valgonians" , ability: "Many" , planet: "Earth"}, {name: "Fyrrians" , ability: "Many" , planet: "Fyyro"}]
console.log(worldItems[0]);
console.log(worldItems[1].name);

worldItems[2].name = "Vampires", worldItems[2].planet = "Earth"
console.log(worldItems)