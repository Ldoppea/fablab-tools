import fs from 'node:fs/promises'

const args = process.argv

console.log(args)

const lineOffsetX = +args[2]
const lineOffsetY = +args[3]
const lineWidth = +args[4]

const squareStartX = 10
const squareStartY = 10

const squareWidth = lineOffsetX + lineWidth
const squareHeight = lineOffsetY

const lineStartX = squareStartX + lineOffsetX

console.log({
  lineOffsetX,
  lineOffsetY,
  lineWidth,
  squareStartX,
  squareStartY,
  squareWidth,
  squareHeight,
  lineStartX
})

const svg = `
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- Created with Inkscape (http://www.inkscape.org/) -->

<svg
   width="210mm"
   height="297mm"
   viewBox="0 0 210 297"
   version="1.1"
   id="svg1"
   inkscape:version="1.4.2 (f4327f4, 2025-05-13)"
   sodipodi:docname="pattern.svg"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:svg="http://www.w3.org/2000/svg">
  <sodipodi:namedview
     id="namedview1"
     pagecolor="#ffffff"
     bordercolor="#000000"
     borderopacity="0.25"
     inkscape:showpageshadow="2"
     inkscape:pageopacity="0.0"
     inkscape:pagecheckerboard="0"
     inkscape:deskcolor="#d1d1d1"
     inkscape:document-units="mm"
     inkscape:zoom="1.0396254"
     inkscape:cx="261.15176"
     inkscape:cy="454.49063"
     inkscape:window-width="2560"
     inkscape:window-height="1369"
     inkscape:window-x="-8"
     inkscape:window-y="-8"
     inkscape:window-maximized="1"
     inkscape:current-layer="svg1" />
  <defs
     id="defs1" />
  <path
     style="fill:none;stroke:#59bf00;stroke-width:0.001;stroke-dasharray:none"
     d="M ${squareStartX},${squareStartY} v ${squareHeight} h ${squareWidth} v -${squareHeight} h -${squareWidth} z"
     id="path1" />
  <path
     style="fill:none;stroke:#FF0000;stroke-width:0.001;stroke-dasharray:none"
     d="M ${lineStartX},${squareStartY} h ${lineWidth} z"
     id="path2" />
</svg>
`

fs.writeFile('./cutFile.svg', svg)