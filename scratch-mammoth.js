const mammoth = require("mammoth")

async function test() {
    console.log("Mammoth loaded")
    console.log("Transforms:", Object.keys(mammoth.transforms))
}
test()
