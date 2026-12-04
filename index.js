const ichibanSushiMenu = [
  { id: 1, name: "Tamago Sushi", category: "Nigiri & Inari", price: 19800 },
  { id: 2, name: "Kani Sushi", category: "Nigiri & Inari", price: 19800 },
  { id: 3, name: "Tobiko Sushi", category: "Nigiri & Inari", price: 28600 },
  { id: 4, name: "Corn Mayo Inari", category: "Nigiri & Inari", price: 28600 },
  { id: 5, name: "Chuka Wakame Sushi", category: "Nigiri & Inari", price: 33000 },
  { id: 8, name: "Tekka Maki", category: "Sushi Rolls", price: 36300 },
  { id: 9, name: "Fish Cake Roll", category: "Sushi Rolls", price: 38500 },
  { id: 10, name: "Chicken Mentai Roll", category: "Sushi Rolls", price: 38500 },
  { id: 32, name: "Sushi Attack Ichikuma", category: "Platters & Bundles", price: 66000 },
  { id: 33, name: "Sushi Attack Ichimura", category: "Platters & Bundles", price: 66000 },
  { id: 34, name: "Sushi Attack Nimura", category: "Platters & Bundles", price: 66000 },
  { id: 35, name: "Sushi Attack Ganbatte", category: "Platters & Bundles", price: 77000 },
  { id: 41, name: "Spicy Dry Ramen", category: "Ramen", price: 40700 },
  { id: 42, name: "Chicken Katsu Ramen", category: "Ramen", price: 44000 },
  { id: 43, name: "Chicken Katsu Hotplate Ramen", category: "Ramen", price: 44000 },
  { id: 84, name: "Ocha", category: "Beverages", price: 11000 },
  { id: 85, name: "Air Mineral (330 ml)", category: "Beverages", price: 12100 },
  { id: 86, name: "Tehbotol Sosro Kotak", category: "Beverages", price: 13200 },
  { id: 87, name: "Lemon Tea", category: "Beverages", price: 15400 },
  { id: 88, name: "Lemonade", category: "Beverages", price: 15400 },
  { id: 89, name: "Orange Juice", category: "Beverages", price: 15400 },
  { id: 90, name: "Blackcurrant", category: "Beverages", price: 15400 },
  { id: 91, name: "Milo", category: "Beverages", price: 16500 },
]

const anyTea = ichibanSushiMenu.filter(menu => menu.name
  .toLowerCase()
  .includes("tea")
)

console.log("built-in tea search",anyTea)

const anyTeaManual = []
const searchTarget = "tea"
const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const lower = "abcdefghijklmnopqrstuvwxyz"

for (let i = 0; i < ichibanSushiMenu.length; i++) {
  const menuName = ichibanSushiMenu[i].name
  let lowerName = ""

  // toLowerCase
  for (let j = 0; j < menuName.length; j++) {
    let char = menuName[j]
    // console.log(`char ${j} `, char)
    for (let k = 0; k < 26; k++) {
      if (char === upper[k]) {
        char = lower[k]
        break
      }
    }
    lowerName += char
    // console.log("lowerName", lowerName)
  }



  // includes
  let found = false
  const indexWindow = lowerName.length - searchTarget.length
  // console.log(`indexWindow ${lowerName}`,indexWindow)
  for (let j = 0; j <= indexWindow ; j++) {
    let match = true
    for (let k = 0; k < searchTarget.length; k++) {
      const window = lowerName[j+k]
      // console.log("target", searchTarget[k])
      // console.log("curr", window)
      if (window !== searchTarget[k]) {
        match = false
        break
      }
    }
    if (match) {
      found= true
      break
    }
  }

  // filter
  if (found) {
    anyTeaManual[anyTeaManual.length] = ichibanSushiMenu[i]
  }
}

console.log("manual Tea search", anyTeaManual)
