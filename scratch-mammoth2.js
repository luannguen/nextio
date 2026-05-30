const mammoth = require("mammoth")

async function test() {
    const paragraphTransform = mammoth.transforms.paragraph((paragraph) => {
        if (paragraph.alignment) {
            console.log("Found alignment:", paragraph.alignment)
            // We can mutate the styleId or add a custom style name to trigger the styleMap
            return {
                ...paragraph,
                styleName: `align-${paragraph.alignment}`,
            }
        }
        return paragraph
    })

    console.log("Transform logic seems valid.")
}
test()
