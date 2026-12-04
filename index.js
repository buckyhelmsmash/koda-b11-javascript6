const ichibanSushiMenu = [
  { id: 1, name: "Tamago Sushi", category: "Nigiri & Inari", price: 19800 },
  { id: 86, name: "Tehbotol Sosro Kotak", category: "Beverages", price: 13200 },
  { id: 87, name: "Lemon Tea", category: "Beverages", price: 15400 },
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
