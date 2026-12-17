// "Lib" Copyright 2025 by Rod Pierce
// http://localhost/mathsisfun/app.html?folder=geometry&file=geom-quad
// https://www.mathsisfun.com/geometry/images/geom-quad.js

let dragQ,
	my = {}

let chooseQ, dragNo, pts // x TODO: this. or my. all of these

function init() {
	let version = '0.871'
	my.mode = getJSQueryVar('mode', 'choose')

	my.theme = new Theme()

	chooseQ = false
	my.inscrQ = false

	// for some modes: change mode to 'any' after setting flags
	switch (my.mode) {
		//		case 'type':
		case 'choose':
			chooseQ = true
			my.mode = 'any'
			break
		case 'inscr':
			chooseQ = true
			my.inscrQ = true
			my.mode = 'any'
			break
	}

	console.log('my.mode', my.mode, my.inscrQ, chooseQ)

	dragQ = false

	my.dotRad = 10

	let s = ''
	s += '<div id="main" style="position:relative; width:' + my.wd + 'px; height:' + my.ht + 'px; border-radius: 9px; margin:auto; display:block; ">'
	s += '<canvas id="can" width="' + my.wd + '" height="' + my.ht + '" style="z-index:4; "></canvas>'
	s += '<div id="title" class="out" style="font: 12pt arial; font-weight: bold; position:absolute; top:14px; left:20px; width:540px; text-align:center;"></div>'
	s += '<div id="descr" class="out" style="font: 10pt arial; font-weight: bold; position:absolute; top:35px; left:20px; width:540px; text-align:center;"></div>'

	if (chooseQ) {
		s += '<form onclick="doType()" id="formtype" class="control" style="font: 11pt arial; font-weight: bold; padding: 5px; position:absolute; top:2px; left:2px; z-index:3; text-align:left; ">'
		let opts = [
			[0, 'Any'],
			[1, 'Parallelogram'],
			[2, 'Square'],
			[2, 'Rectangle'],
			[2, 'Rhombus'],
			[1, 'Trapezoid'],
			[1, 'Kite'],
		]
		for (let i = 0; i < opts.length; i++) {
			let chkStr = opts[i][0] == 0 ? 'checked' : ''
			let tabStr = opts[i][0] == 2 ? ' &nbsp; ' : ''
			let idStr = 'r' + i
			s += tabStr + '<label for="' + idStr + '" style="cursor:pointer;"><input type="radio" name="typ" id="' + idStr + '" value="' + opts[i][1] + '" style="height:18px;" ' + chkStr + ' />' + opts[i][1] + '</label><br/>'
		}
		s += '</form>'
	}

	s += wrap({ id: 'adiv', tag: 'div', pos: 'abs', style: 'right:5px; bottom:3px;' }, '<button id="anglesBtn" onclick="toggleAngles()" style="z-index:2; " class="btn lo" >Angles</button>', '<button id="sidesBtn" onclick="toggleSides()" style="z-index:2; " class="btn hi" >Sides</button>', '<button id="diagsBtn" onclick="toggleDiags()" style="z-index:2; " class="btn lo" >Diags</button>', '<button id="resetBtn" onclick="reset()" style="z-index:2; " class="btn" >Reset</button>')

	s += wrap({ cls: 'copyrt', pos: 'abs', style: 'left:5px; bottom:3px' }, '&copy; 2025 Rod Pierce v' + version)
	s += '</div>'

	//s = s.replace(/sss/g, 'style="height:18px; "');
	//console.log(s);
	docInsert(s)

	my.can = new Can('can', my.wd, my.ht, 2)

	dragNo = 0

	my.anglesQ = false
	my.sidesQ = true
	my.diagsQ = false

	my.titleStr = 'Quadrilateral'
	my.descrStr = ''

	my.numPts = 4
	my.shapes = []
	my.quad = new Quad()
	//my.quad.setAllKnown(false);
	my.quad.setLabels('', '', '', '', '', '')
	//my.quad.setPts([pts[0].getPt(), pts[1].getPt(), pts[2].getPt()]);

	shapesMake()

	shapesDraw()

	// let el = my.can.el
	// el.addEventListener('mousedown', onMouseDown, false)
	// el.addEventListener('touchstart', onTouchStart, false)
	// el.addEventListener('mousemove', doPointer, false)

	let el = my.can.el
	el.addEventListener('mousedown', onMouseDown, false)
	el.addEventListener('touchstart', onTouchStart, false)
	el.addEventListener('mousemove', doPointer, false)

	my.theme.resize()

	doType()
}

function reset() {
	shapesMake()
	update()
}

function update() {
	doType()
}

function toggleAngles() {
	my.anglesQ = !my.anglesQ
	toggleBtn('anglesBtn', my.anglesQ)
	update()
}

function toggleSides() {
	my.sidesQ = !my.sidesQ
	toggleBtn('sidesBtn', my.sidesQ)
	update()
}

function toggleDiags() {
	my.diagsQ = !my.diagsQ
	toggleBtn('diagsBtn', my.diagsQ)
	update()
}

function toggleBtn(btn, onq) {
	if (onq) {
		document.getElementById(btn).classList.add('hi')
		document.getElementById(btn).classList.remove('lo')
	} else {
		document.getElementById(btn).classList.add('lo')
		document.getElementById(btn).classList.remove('hi')
	}
}

function drawBG(w, h) {
	//console.log("drawBG",w,h);
	let g = my.can.g

	g.lineWidth = 1

	for (let i = 0; i < 10; i++) {
		let xPix = i * 60
		g.beginPath()
		if (i % 2) {
			g.strokeStyle = 'rgba(0,0,256,0.2)'
		} else {
			g.strokeStyle = 'rgba(0,0,256,0.1)'
		}
		g.moveTo(xPix, 0)
		g.lineTo(xPix, h)
		g.stroke()
	}
	for (let i = 0; i < 6; i++) {
		let yPix = i * 60
		g.beginPath()
		if (i % 2) {
			g.strokeStyle = 'rgba(0,0,256,0.2)'
		} else {
			g.strokeStyle = 'rgba(0,0,256,0.1)'
		}
		g.moveTo(0, yPix)
		g.lineTo(w, yPix)
		g.stroke()
	}
}

function onTouchStart(ev) {
	let touch = ev.targetTouches[0]
	ev.clientX = touch.clientX
	ev.clientY = touch.clientY
	ev.touchQ = true
	onMouseDown(ev)
}

function ontouchmove(ev) {
	//Assume only one touch/only process one touch even if there's more
	let touch = ev.targetTouches[0]
	ev.clientX = touch.clientX
	ev.clientY = touch.clientY
	ev.touchQ = true
	mouseMoveListener(ev)

	ev.preventDefault()
}

function ontouchend() {
	let el = my.can.el
	el.addEventListener('touchstart', onTouchStart, false)
	window.removeEventListener('touchend', ontouchend, false)
	if (dragQ) {
		dragQ = false
		window.removeEventListener('touchmove', ontouchmove, false)
	}
}

function doPointer(ev) {
	document.body.style.cursor = 'default'

	let mouse = my.can.mousePos(ev)

	for (let i = 0; i < my.numPts; i++) {
		let shape = my.shapes[i]
		shape.inQ = false
		if (hitTest(shape, mouse.x, mouse.y)) {
			dragNo = i
			shape.inQ = true
			document.body.style.cursor = 'pointer'
			shapesDraw()
		}
	}
}

function onMouseDown(ev) {
	// http://rectangleworld.com/demos/SimpleDragging/SimpleDragging
	let i
	//We are going to pay attention to the layering order of the objects so that if a mouse down occurs over more than object,
	//only the topmost one will be dragged.
	let highestIndex = -1

	//getting mouse position correctly, being mindful of resizing that may have occured in the browser:
	// let bRect = el.getBoundingClientRect()
	// let mouseX = (ev.clientX - bRect.left) * (el.width / ratio / bRect.width)
	// let mouseY = (ev.clientY - bRect.top) * (el.height / ratio / bRect.height)

	let mouse = my.can.mousePos(ev)

	//find which shape was clicked
	for (i = 0; i < my.numPts; i++) {
		if (hitTest(my.shapes[i], mouse.x, mouse.y)) {
			dragNo = i
			dragQ = true
			if (i > highestIndex) {
				//We will pay attention to the point on the object where the mouse is "holding" the object:
				my.dragHoldX = mouse.x - my.shapes[i].x
				my.dragHoldY = mouse.y - my.shapes[i].y
				highestIndex = i
				dragNo = i
			}
		}
	}

	if (dragQ) {
		if (ev.touchQ) {
			window.addEventListener('touchmove', ontouchmove, false)
		} else {
			window.addEventListener('mousemove', mouseMoveListener, false)
		}
		doType()
	}

	let el = my.can.el
	if (ev.touchQ) {
		el.removeEventListener('touchstart', onTouchStart, false)
		window.addEventListener('touchend', ontouchend, false)
	} else {
		el.removeEventListener('mousedown', onMouseDown, false)
		window.addEventListener('mouseup', mouseUpListener, false)
	}

	//code below prevents the mouse down from having an effect on the main browser window:
	if (ev.preventDefault) {
		ev.preventDefault()
	} //standard
	else if (ev.returnValue) {
		ev.returnValue = false
	} //older IE
	return false
}

function mouseUpListener() {
	let el = my.can.el
	el.addEventListener('mousedown', onMouseDown, false)
	window.removeEventListener('mouseup', mouseUpListener, false)
	if (dragQ) {
		dragQ = false
		window.removeEventListener('mousemove', mouseMoveListener, false)
	}
}

function mouseMoveListener(ev) {
	let posX
	let posY
	let shapeRad = my.shapes[dragNo].rad
	let el = my.can.el

	let minX = shapeRad
	let maxX = el.width - shapeRad
	let minY = shapeRad
	let maxY = el.height - shapeRad
	//getting mouse position correctly

	let mouse = my.can.mousePos(ev)

	//clamp x and y positions to prevent object from dragging outside of canvas
	posX = mouse.x - my.dragHoldX
	posX = posX < minX ? minX : posX > maxX ? maxX : posX
	posY = mouse.y - my.dragHoldY
	posY = posY < minY ? minY : posY > maxY ? maxY : posY

	my.shapes[dragNo].x = posX
	my.shapes[dragNo].y = posY
	doType()
}

function hitTest(shape, mx, my) {
	let dx
	let dy
	dx = mx - shape.x
	dy = my - shape.y

	//a "hit" will be registered if the distance away from the center is less than the radius of the circular object
	return dx * dx + dy * dy < shape.rad * shape.rad
}

function doType() {
	//console.log("doType", getType());

	switch (getType().toLowerCase()) {
		case 'any':
			my.titleStr = 'Quadrilateral'
			my.descrStr = ''
			break
		case 'parallelogram':
			my.titleStr = 'Parallelogram'
			my.descrStr = 'Opposite sides parallel'
			my.quad.makeParallel(dragNo)
			break
		case 'square':
			my.titleStr = 'Square'
			my.descrStr = 'All sides equal, all right angles'
			my.quad.makeRegular(dragNo, my.wd / 2 + 30, my.ht / 2)
			break
		case 'rectangle':
			my.titleStr = 'Rectangle'
			my.descrStr = 'All right angles'
			my.quad.makeRectangle(dragNo)
			break
		case 'rhombus':
			my.titleStr = 'Rhombus'
			my.descrStr = 'All sides equal'
			my.quad.makeRhombus(dragNo)
			break
		case 'trapezoid':
			my.titleStr = 'Trapezoid (UK: Trapezium)'
			my.descrStr = 'One pair of sides parallel'
			my.quad.makeTrapez(dragNo)
			break
		case 'kite':
			my.titleStr = 'Kite'
			my.descrStr = 'Two sets of equal adjacent sides'
			my.quad.makeKite(dragNo)
			break
		default:
	}

	my.can.clear()

	drawBG(this.w, this.h)
	shapesDraw()
}

function getType() {
	let typeStr = my.mode

	if (chooseQ) {
		let buttons = document.getElementsByName('typ')
		for (let i = 0; i < buttons.length; i++) {
			//Check if button is checked
			let button = buttons[i]
			if (button.checked) {
				//Return value
				typeStr = button.value
			}
		}
	}

	return typeStr
}

function getDescr() {}

function shapesMake() {
	let i
	let tempX
	let tempY
	let tempColor
	//let pos = [[179, 250], [66, 105], [247, 116]];

	let pos = [
		[200, 60, 'A'],
		[293, 210, 'B'],
		[143, 244, 'C'],
		[126, 86, 'D'],
	]
	switch (getType().toLowerCase()) {
		case 'any':
			break
		case 'parallelogram':
			pos = [
				[230, 64, 'A'],
				[318, 201, 'B'],
				[138, 235, 'C'],
				[50, 98, 'D'],
			]
			break
		case 'square':
		case 'rectangle':
		case 'rhombus':
			break
		case 'trapezoid':
			pos = [
				[154, 113, 'A'],
				[280, 124, 'B'],
				[291, 217, 'C'],
				[73, 198, 'D'],
			]
			break
		case 'kite':
			pos = [
				[259, 155, 'A'],
				[201, 75, 'B'],
				[108, 110, 'C'],
				[145, 258, 'D'],
			]
			break
		default:
	}

	my.shapes = []
	for (i = 0; i < my.numPts; i++) {
		tempX = pos[i][0]
		tempY = pos[i][1]
		if (chooseQ) {
			tempX += 100 // move over to make room for user options
		}
		tempColor = 'rgb(' + 0 + ',' + 0 + ',' + 255 + ')'
		let tempShape = {
			x: tempX,
			y: tempY,
			rad: 9,
			color: tempColor,
		}
		my.shapes.push(tempShape)

		//angleBox = new TextBox(g, "Arial", 24, 100, 1, "", 150, 110, false);
	}
}

function shapesDraw() {
	my.can.clear()
	let g = my.can.g

	if (my.sidesQ) {
		g.strokeStyle = my.theme.clr('line')
		g.moveTo(my.shapes[my.numPts - 1].x, my.shapes[my.numPts - 1].y)
		for (let i = 0; i < my.numPts; i++) {
			g.lineTo(my.shapes[i].x, my.shapes[i].y)
			g.fillStyle = 'hsla(240,100%,70%,10%)'
		}
		g.fill()
		g.stroke()
	}

	for (let i = 0; i < my.numPts; i++) {
		let dot = my.shapes[i]

		// circle
		g.fillStyle = dot.inQ ? my.theme.clr('dotHi') : my.theme.clr('dotMain')
		g.beginPath()
		g.arc(dot.x, dot.y, my.dotRad, 0, 2 * Math.PI, false)
		g.closePath()
		g.fill()

		//dot
		g.fillStyle = my.theme.clr('dotMid')
		g.beginPath()
		g.arc(dot.x, dot.y, 2, 0, 2 * Math.PI, false)
		g.closePath()
		g.fill()

		g.fillStyle = my.theme.clr('dotTxt')
		g.font = '16px Arial'
		g.textAlign = 'left'
		g.beginPath()
		g.fillText(String.fromCharCode(65 + i), dot.x + 8, dot.y - 4, 100)
		g.closePath()
		g.fill()

		// g.font = '14px Arial'
		// g.fillStyle = 'hsla(60,100%,30%,100%)'
		// g.fillText(String.fromCharCode(65 + i), dot.x + 6, dot.y - 6, 100)

		my.quad.setxy(i, dot.x, dot.y)
		//my.quad.setAllKnown(false);
		//dbg += '[' + Math.floor(my.shapes[i].x) + "," + Math.floor(my.shapes[i].y) + "],";
	}
	//console.log(dbg);

	my.quad.updateMe()

	if (my.anglesQ) my.quad.drawAngles(g)
	if (my.sidesQ) my.quad.drawSides(g)
	if (my.diagsQ) my.quad.drawDiags(g)
	if (my.inscrQ) my.quad.drawInscr(g)

	if (my.mode == 'area') {
		my.quad.setDec(1)
		my.quad.setKnown('a', true)
		//my.quad.setKnown("b", true);
		//my.quad.setKnown("c", true);

		let base = Number(my.quad.getUserStr('a'))
		let ht = my.quad.getAltitude(0)

		let s = ''
		if (ht < 0.3 || base < 0.3) {
			s = 'Is that a Quadrilateral?'
		} else {
			s = 'Area = &frac12; &times; '
			s += base
			s += ' &times; '
			s += ht
			s += ' = '
			s += Math.round(0.5 * base * ht, 2)
		}

		my.quad.drawAltitude(g, 0)
		my.quad.drawSides(g)

		document.getElementById('title').innerHTML = s
		//document.getElementById("dbg").innerHTML = "debug";
	}

	if (my.mode == 'perim') {
		my.quad.drawSides(g)

		let s = 'Perimeter = '
		let sum = 0
		for (let i = 0; i < my.numPts; i++) {
			let side = Math.round(my.quad.getVal(String.fromCharCode(97 + i)))
			s += side + ' + '
			sum += side
		}
		s = s.substring(0, s.length - 2)
		s += ' = ' + sum
		document.getElementById('title').innerHTML = s
	}

	let angs
	if (my.mode == 'angles') {
		angs = my.quad.drawAngles(g)
		let s = ''
		for (let i = 0; i < my.numPts; i++) {
			s += angs[i] + '° + '
		}
		s = s.substring(0, s.length - 2)
		s += ' = 180°'
		document.getElementById('title').innerHTML = s
	}

	if (my.mode == 'type') {
		angs = my.quad.drawAngles(g)
		//descr = "Quadrilateral";
		//info = "?";

		document.getElementById('title').innerHTML = my.titleStr
		document.getElementById('descr').innerHTML = my.descrStr
	}
}

//}
/********************/

/** Libraries **/

function TextBox(ig, ifont, ifontSize, iwd, ilines, itxt, ix, iy, iinputQ) {
	this.g = ig
	this.font = ifont
	this.fontSize = ifontSize
	this.wd = iwd
	this.lines = ilines
	this.txt = itxt
	this.posx = ix
	this.posy = iy
	this.clr = '#000000'
	this.refresh()
}
TextBox.prototype.refresh = function () {
	this.g.font = this.fontSize + 'px ' + this.font
	this.g.fillStyle = this.clr
	this.g.fillText(this.txt, this.posx, this.posy, this.wd)
}
TextBox.prototype.setText = function (itxt) {
	this.txt = itxt
	this.refresh()
}
TextBox.prototype.setClr = function (iclr) {
	this.clr = iclr
}

class Quad {
	constructor() {
		//numPts = 4;
		//let sides = [3, 4, 5, 6];
		//let sideLabels = [];
		//let sideSprite = new Sprite;
		let sideTextArray = []

		// let angles = [];
		this.sideLabels = []
		this.angleLabels = []

		//let angleSprite:Sprite = new Sprite;
		let angleTextArray = []

		//let genSprite = new Sprite;
		//let defaultAngleLabels = ["A", "B", "C"];
		//let defaultSideLabels = ["c", "a", "b"];
		let isAngleKnownQ = [false, false, false]
		let isSideKnownQ = [false, false, false]

		let dec = 1 // decimal places

		let types = []

		let fillQ = true

		this.scaleFactor = 1

		//let extraBox = new TextBox("", 16, 100, 1, "", 0, 0, true);
		//	addChild(angleSprite);
		//	addChild(sideSprite);
		//	addChild(genSprite);
		pts = new Array(my.numPts)
		for (let k = 0; k < my.numPts; k++) {
			pts[k] = new Pt(0, 0)
			/*
			 let angleText = new TextBox("Arial", 16, 50, 1, "");
			 angleText.setAlign("center");
			 angleText.textColor = 0x0000ff;
			 addChild(angleText);
			 angleTextArray.push(angleText);
 
			 let sideText = new TextBox("Arial", 16, 50, 1, "");
			 sideText.setAlign("center");
			 sideText.textColor = 0xff0000;
			 addChild(sideText);
			 sideTextArray.push(sideText);
			 */
		}

		//sideLabels = defaultSideLabels;
		// angleLabels = defaultAngleLabels;
		//extraBox.visible = false;
		//addChild(extraBox);
	}
	makeRegular(PointNum, midX, midY) {
		let movedQ = true

		let obj = my.shapes[PointNum]
		let radius = dist(midX - obj.x, midY - obj.y)
		if (radius > 180) radius = 180
		let SttAngle = Math.atan2(obj.y - midY, obj.x - midX)
		let dAngle = (Math.PI * 2) / 4

		for (let i = 0; i < my.numPts; i++) {
			obj = my.shapes[i]
			let angle = SttAngle + (i - PointNum) * dAngle
			obj.x = midX + radius * Math.cos(angle)
			obj.y = midY + radius * Math.sin(angle)

			if (i != PointNum) {
				my.shapes[i].x = obj.x
				my.shapes[i].y = obj.y
			}
		}

		return movedQ
	}
	makeParallel(PointNum) {
		// Want 4 Points to work on
		let ANum = PointNum
		let BNum = PointNum + 1
		let CNum = PointNum + 2
		let DNum = PointNum + 3
		if (BNum >= my.numPts) BNum -= my.numPts
		if (CNum >= my.numPts) CNum -= my.numPts
		if (DNum >= my.numPts) DNum -= my.numPts
		let Aobj = my.shapes[ANum]
		let Bobj = my.shapes[BNum]
		let Cobj = my.shapes[CNum]
		let Dobj = my.shapes[DNum]
		// Move D so that DA||CB and DC||AB
		let ABx = Aobj.x - Bobj.x
		let ABy = Aobj.y - Bobj.y

		Dobj.x = Cobj.x + ABx
		Dobj.y = Cobj.y + ABy

		//updateMe();
	}
	makeKite(PointNum) {
		// could probably be simplified a lot!
		// currently works out origin as halfway between points B and D (symmetrically opposote each other)
		// and then the angle from the dragging point ... but not if too close to origin for A and C (then use point opposite)
		// then arrange points like a cross, but points A and C can have negative distance if that is less of a jump for them
		// Want 4 Points to work on
		let ANum = 3 // NB different numbers so that changing the 4th number to add up to 360 (elsewhere) does not affect opposite c
		let BNum = 0
		let CNum = BNum + 1
		let DNum = CNum + 1

		let Aobj = my.shapes[ANum]
		let Bobj = my.shapes[BNum]
		let Cobj = my.shapes[CNum]
		let Dobj = my.shapes[DNum]

		// Assume that A and C are where equal lines join, so B and D are symmetrical
		// rotation point O is halfway between B and D
		let Ox = (Bobj.x + Dobj.x) / 2
		let Oy = (Bobj.y + Dobj.y) / 2

		let Angle = 0
		let d = 0
		if (PointNum == ANum) {
			// A
			d = dist(Aobj.x - Ox, Aobj.y - Oy)
			if (d > 20) {
				// to stop it rotating about thius point when nering cross-over between concave and convex
				Angle = Math.atan2(Aobj.y - Oy, Aobj.x - Ox)
			} else {
				Angle = Math.atan2(Cobj.y - Oy, Cobj.x - Ox) + Math.PI
			}
			console.log('A')
		}
		if (PointNum == BNum) {
			// B
			Angle = Math.atan2(Bobj.y - Oy, Bobj.x - Ox) + Math.PI / 2
			console.log('B')
		}
		if (PointNum == CNum) {
			// C
			d = dist(Cobj.x - Ox, Cobj.y - Oy)
			if (d > 20) {
				Angle = Math.atan2(Cobj.y - Oy, Cobj.x - Ox) + Math.PI
			} else {
				Angle = Math.atan2(Aobj.y - Oy, Aobj.x - Ox)
			}
			console.log('C')
		}
		if (PointNum == DNum) {
			// D
			Angle = Math.atan2(Dobj.y - Oy, Dobj.x - Ox) - Math.PI / 2
			console.log('D')
		}
		let BO = dist(Bobj.x - Ox, Bobj.y - Oy)
		// rotate
		Bobj.x = Ox + BO * Math.cos(Angle - Math.PI / 2)
		Bobj.y = Oy + BO * Math.sin(Angle - Math.PI / 2)
		Dobj.x = Ox + BO * Math.cos(Angle + Math.PI / 2)
		Dobj.y = Oy + BO * Math.sin(Angle + Math.PI / 2)

		Aobj = this.kitePosNegPt(Aobj, Ox, Oy, Angle)
		Cobj = this.kitePosNegPt(Cobj, Ox, Oy, Angle)
	}
	kitePosNegPt(pt, Ox, Oy, Angle) {
		let d = dist(pt.x - Ox, pt.y - Oy)

		let posPt = new Pt(0, 0)
		posPt.x = Ox + d * Math.cos(Angle)
		posPt.y = Oy + d * Math.sin(Angle)
		let posD = dist(pt.x - posPt.x, pt.y - posPt.y)

		let negPt = new Pt(0, 0)
		negPt.x = Ox - d * Math.cos(Angle)
		negPt.y = Oy - d * Math.sin(Angle)
		let negD = dist(pt.x - negPt.x, pt.y - negPt.y)

		if (posD < negD) {
			//        return posPt;  // no, need to update original point
			pt.x = Ox + d * Math.cos(Angle)
			pt.y = Oy + d * Math.sin(Angle)
		} else {
			//        return negPt;
			pt.x = Ox - d * Math.cos(Angle)
			pt.y = Oy - d * Math.sin(Angle)
		}

		return pt
	}
	makeKiteConcaveOnly(PointNum) {
		// the original (and much simpler) makeKite
		// but it only allows concave kites (not darts)
		// as it finds the origin and angle then puts the points in a cross formation
		// Want 4 Points to work on
		let ANum = 3 // NB different numbers so that changing the 4th number to add up to 360 (elsewhere) does not affect opposite c
		let BNum = 0
		let CNum = BNum + 1
		let DNum = CNum + 1

		let Aobj = my.shapes[ANum]
		let Bobj = my.shapes[BNum]
		let Cobj = my.shapes[CNum]
		let Dobj = my.shapes[DNum]

		// Assume that A and C are where equal lines join, so B and D are symmetrical
		// rotation point O is halfway between B and D
		let Ox = (Bobj.x + Dobj.x) / 2
		let Oy = (Bobj.y + Dobj.y) / 2

		let Angle = 0
		let d = 0
		if (PointNum == ANum) {
			// A
			d = dist(Aobj.x - Ox, Aobj.y - Oy)
		}
		if (PointNum == BNum) {
			// B
			Angle = Math.atan2(Bobj.y - Oy, Bobj.x - Ox) + Math.PI / 2
		}
		if (PointNum == CNum) {
			// C
			Angle = Math.atan2(Cobj.y - Oy, Cobj.x - Ox) + Math.PI
		}
		if (PointNum == DNum) {
			// D
			Angle = Math.atan2(Dobj.y - Oy, Dobj.x - Ox) - Math.PI / 2
		}
		let BO = dist(Bobj.x - Ox, Bobj.y - Oy)
		// rotate
		Bobj.x = Ox + BO * Math.cos(Angle - Math.PI / 2)
		Bobj.y = Oy + BO * Math.sin(Angle - Math.PI / 2)
		Dobj.x = Ox + BO * Math.cos(Angle + Math.PI / 2)
		Dobj.y = Oy + BO * Math.sin(Angle + Math.PI / 2)

		let AO = dist(Aobj.x - Ox, Aobj.y - Oy)
		let CO = dist(Cobj.x - Ox, Cobj.y - Oy)

		// concave only
		Aobj.x = Ox + AO * Math.cos(Angle)
		Aobj.y = Oy + AO * Math.sin(Angle)
		Cobj.x = Ox + CO * Math.cos(Angle - Math.PI)
		Cobj.y = Oy + CO * Math.sin(Angle - Math.PI)
	}
	makeRhombus(PointNum) {
		// Want 4 Points to work on
		let ANum = PointNum - 1
		let BNum = PointNum
		let CNum = PointNum + 1
		let DNum = PointNum + 2
		if (ANum < 0) ANum += my.numPts
		if (CNum >= my.numPts) CNum -= my.numPts
		if (DNum >= my.numPts) DNum -= my.numPts
		let Aobj = my.shapes[ANum]
		let Bobj = my.shapes[BNum]
		let Cobj = my.shapes[CNum]
		let Dobj = my.shapes[DNum]
		// Fixed Side Lemgth
		let Side = 150
		//
		let Angle = Math.atan2(Aobj.y - Bobj.y, Aobj.x - Bobj.x)
		Aobj.x = Bobj.x + Side * Math.cos(Angle)
		Aobj.y = Bobj.y + Side * Math.sin(Angle)
		//
		Angle = Math.atan2(Cobj.y - Bobj.y, Cobj.x - Bobj.x)
		Cobj.x = Bobj.x + Side * Math.cos(Angle)
		Cobj.y = Bobj.y + Side * Math.sin(Angle)
		// point D will be symmetrically opposite B
		// So double the angle from AB to AC
		let AngleAB = Math.atan2(Bobj.y - Aobj.y, Bobj.x - Aobj.x)
		let AngleAC = Math.atan2(Cobj.y - Aobj.y, Cobj.x - Aobj.x)
		let AngleDiff = AngleAB - AngleAC
		let AngleAD = AngleAB - AngleDiff * 2
		Dobj.x = Aobj.x + Side * Math.cos(AngleAD)
		Dobj.y = Aobj.y + Side * Math.sin(AngleAD)

		//updateMe();
	}
	makeRectangle(PointNum) {
		// Want 4 Points to work on
		let ANum = PointNum - 1
		let BNum = PointNum
		let CNum = PointNum + 1
		let DNum = PointNum + 2
		if (ANum < 0) ANum += my.numPts
		if (CNum >= my.numPts) CNum -= my.numPts
		if (DNum >= my.numPts) DNum -= my.numPts
		let Aobj = my.shapes[ANum]
		let Bobj = my.shapes[BNum]
		let Cobj = my.shapes[CNum]
		let Dobj = my.shapes[DNum]
		//
		let Angle = Math.atan2(Aobj.y - Bobj.y, Aobj.x - Bobj.x)
		let AD = dist(Dobj.x - Aobj.x, Dobj.y - Aobj.y)
		//AB = Math.distance(Bobj.X,Bobj.Y,Aobj.X,Aobj.Y);
		Cobj.x = Bobj.x + AD * Math.cos(Angle - Math.PI / 2)
		Cobj.y = Bobj.y + AD * Math.sin(Angle - Math.PI / 2)
		Dobj.x = Aobj.x + AD * Math.cos(Angle - Math.PI / 2)
		Dobj.y = Aobj.y + AD * Math.sin(Angle - Math.PI / 2)

		//this.updateMe();
	}
	makeTrapez(PointNum) {
		// Want 4 Points to work on
		let ANum = 0
		let BNum = 1
		let CNum = 2
		let DNum = 3
		if (ANum < 0) ANum += my.numPts
		if (CNum >= my.numPts) CNum -= my.numPts
		if (DNum >= my.numPts) DNum -= my.numPts
		let Aobj = my.shapes[ANum]
		let Bobj = my.shapes[BNum]
		let Cobj = my.shapes[CNum]
		let Dobj = my.shapes[DNum]
		// Two sides parallel AB||CD
		let Angle = 0
		let AB = 0
		let CD = 0
		switch (PointNum) {
			case 0: // A
				Angle = Math.atan2(Aobj.y - Bobj.y, Aobj.x - Bobj.x)
				CD = dist(Dobj.x - Cobj.x, Dobj.y - Cobj.y)
				Dobj.x = Cobj.x + CD * Math.cos(Angle)
				Dobj.y = Cobj.y + CD * Math.sin(Angle)
				break
			case 1: // B
				Angle = Math.atan2(Bobj.y - Aobj.y, Bobj.x - Aobj.x)
				CD = dist(Dobj.x - Cobj.x, Dobj.y - Cobj.y)
				Cobj.x = Dobj.x + CD * Math.cos(Angle)
				Cobj.y = Dobj.y + CD * Math.sin(Angle)
				break
			case 2: // C
				Angle = Math.atan2(Cobj.y - Dobj.y, Cobj.x - Dobj.x)
				AB = dist(Aobj.x - Bobj.x, Aobj.y - Bobj.y)
				Bobj.x = Aobj.x + AB * Math.cos(Angle)
				Bobj.y = Aobj.y + AB * Math.sin(Angle)
				break
			case 3: // D
				Angle = Math.atan2(Dobj.y - Cobj.y, Dobj.x - Cobj.x)
				AB = dist(Aobj.x - Bobj.x, Aobj.y - Bobj.y)
				Aobj.x = Bobj.x + AB * Math.cos(Angle)
				Aobj.y = Bobj.y + AB * Math.sin(Angle)
				break
		}

		//updateMe();
	}
	getAngles() {
		return [pts[0].getAngle(), pts[1].getAngle(), pts[2].getAngle()]
	}
	getNo(varName) {
		switch (varName) {
			case 'A':
				return 0
			case 'B':
				return 1
			case 'C':
				return 2
			case 'D':
				return 2
			case 'a':
				return 1
			case 'b':
				return 2
			case 'c':
				return 3
			case 'd':
				return 0
		}
		return -1
	}
	getVal(varName) {
		switch (varName) {
			case 'A':
			case 'B':
			case 'C':
			case 'D':
				return pts[this.getNo(varName)].getAngle()
			case 'a':
			case 'b':
			case 'c':
			case 'd':
				return this.sides[this.getNo(varName)]
			default:
		}
		return 0
	}
	/*
	 function getDisplayVal(varName) {
	 switch (varName){
	 case "A":
	 case "B":
	 case "C":
	 return pts[getNo(varName)].getAngle();
	 break;
	 case "a":
	 case "b":
	 case "c":
	 return sides[getNo(varName)];
	 break;
	 default:
	 }
	 return "";
	 }
	 */
	setLabels(angleA, angleB, angleC, angleD, sidea, sideb, sidec, sided) {
		this.setLabel('A', angleA)
		this.setLabel('B', angleB)
		this.setLabel('C', angleC)
		this.setLabel('D', angleC)
		this.setLabel('a', sidea)
		this.setLabel('b', sideb)
		this.setLabel('c', sidec)
		this.setLabel('d', sidec)
	}
	setLabel(varName, labelStr) {
		let lblNo = this.getNo(varName)
		if (lblNo < 0) return
		if (labelStr == null) return
		switch (varName) {
			case 'A':
			case 'B':
			case 'C':
			case 'D':
				this.angleLabels[lblNo] = labelStr
				break
			case 'a':
			case 'b':
			case 'c':
			case 'd':
				this.sideLabels[lblNo] = labelStr
				break
			default:
		}
		//return "";
	}
	getUserStr(varName) {
		switch (varName) {
			case 'A':
			case 'B':
			case 'C':
			case 'D':
				if (this.isKnown(varName)) {
					return this.userAngle(pts[this.getNo(varName)].getAngle()).toString() + 'º'
				} else {
					return this.angleLabels[this.getNo(varName)]
				}
				break
			case 'a':
			case 'b':
			case 'c':
			case 'd':
				if (this.isKnown(varName)) {
					return this.userSide(this.getNo(varName)).toString()
				} else {
					return this.sideLabels[this.getNo(varName)]
				}
				break
			default:
		}
		return ''
	}
	/*
	 function getUserVal(varName):Number {
	 switch (varName){
	 case "A":
	 case "B":
	 case "C":
	 if (isKnown(varName)){
	 return (userAngle(pts[getNo(varName)].getAngle()));
	 }
	 break;
	 case "a":
	 case "b":
	 case "c":
	 if (isKnown(varName)){
	 trace("r=" + userSide(getNo(varName)));
	 return (userSide(getNo(varName)));
	 }
	 break;
	 default:
	 }
	 return 0;
	 }
	 */
	setxy(ptNo, ix, iy) {
		pts[ptNo].setxy(ix, iy)
		//updateMe();
	}
	/*
	 function setPts(pts) {
	 this.pts = pts;
	 updateMe();
	 }
	 */
	updateMe() {
		setAngles(pts)
		this.sides = getSides(pts)
	}
	/*
	 function getPts() {
	 return pts;
	 }
  
	 function getPt(i):Pt {
	 return pts[i];
	 }
	 */
	setAllKnown(knownQ) {
		this.isAngleKnownQ = [knownQ, knownQ, knownQ, knownQ]
		this.isSideKnownQ = [knownQ, knownQ, knownQ, knownQ]
	}
	setKnown(varName, knownQ) {
		switch (varName) {
			case 'A':
			case 'B':
			case 'C':
			case 'D':
				this.isAngleKnownQ[this.getNo(varName)] = knownQ
				break
			case 'a':
			case 'b':
			case 'c':
			case 'd':
				this.isSideKnownQ[this.getNo(varName)] = knownQ
				break
			default:
		}
	}
	isKnown(varName) {
		switch (varName) {
			case 'A':
			case 'B':
			case 'C':
			case 'D':
				return this.isAngleKnownQ[this.getNo(varName)]
			case 'a':
			case 'b':
			case 'c':
			case 'd':
				return this.isSideKnownQ[this.getNo(varName)]
			default:
		}
		return false
	}
	/**/
	userSide(i) {
		return Math.round(this.sides[i] * this.scaleFactor, this.dec)
	}
	userAngle(x) {
		return Math.round((x * 180) / Math.PI, this.dec)
	}
	/*
	 function drawMe() {
	 clear();
	 drawSides();
	 drawAngles();
	 }
	 */
	drawSides(g) {
		// draw sides and sides text
		//sideSprite.graphics.clear();
		//let g:Graphics = sideSprite.graphics;
		/*
		 g.lineStyle(3, 0x8888cc);
		 if (fillQ)
		 g.beginFill(0xffff88, 0.1);
		 g.moveTo(pts[0].x, pts[0].y);
		 g.lineTo(pts[1].x, pts[1].y);
		 g.lineTo(pts[2].x, pts[2].y);
		 g.lineTo(pts[0].x, pts[0].y);
		 if (fillQ)
		 g.endFill();
		 */
		// find centroid
		let ptC = new Pt()
		ptC.setAvg(pts)

		//g.beginPath();
		//g.fillStyle = "#000000";
		//g.arc(ptC.x, ptC.y, 6, 0, Math.PI*2);
		//g.fill();
		g.fillStyle = my.theme.clr('line')
		g.font = 'bold 12px Arial'

		let ptM = new Pt()
		for (let i = 0; i < 4; i++) {
			//if (isSideKnownQ[i]){
			//	sideTextArray[i].text = "" + userSide(i);
			//} else {
			//	sideTextArray[i].text = sideLabels[i];
			//}
			ptM.setAvg([pts[i], pts[loop(i, 0, 3, 1)]]) // midpoint of line

			ptM.interpolate(ptM, ptC, 1.2) // extend outward from centroid

			//g.beginPath();
			//g.fillStyle = "#000000";
			//g.arc(ptM.x, ptM.y, 4, 0, Math.PI*2);
			//g.fill();
			let side = Math.round(this.getVal(String.fromCharCode(97 + loop(i + 2, 0, 3, 1))))
			g.fillText(side, ptM.x - 10, ptM.y + 5, 100)
		}
	}
	drawInscr(g) {
		// draw the inscribed parallelogram
		//let ptC = new Pt();
		//ptC.setAvg(pts);
		g.beginPath()
		g.lineWidth = 2

		g.fillStyle = 'hsla(240,100%,60%,0.1)'

		// inscribed quadrilateral, which happens to be a parallelogram
		let ptM = new Pt()
		for (let i = 0; i < 4; i++) {
			ptM.setAvg([pts[i], pts[loop(i, 0, 3, 1)]]) // midpoint of line
			g.lineTo(ptM.x, ptM.y)
		}
		g.closePath()
		g.stroke()
		g.fill()

		// dots
		g.fillStyle = 'black'
		for (let i = 0; i < 4; i++) {
			ptM.setAvg([pts[i], pts[loop(i, 0, 3, 1)]]) // midpoint of line
			g.beginPath()
			g.arc(ptM.x, ptM.y, 2, 0, 2 * Math.PI)
			g.fill()
		}
	}
	drawAngles(g) {
		// draw angles and angle text
		let angSum = 0
		let angDescr = ''
		let angs = []
		for (let i = 0; i < pts.length; i++) {
			let angDeg = Math.round((pts[i].getAngle() * 180) / Math.PI)

			let d = 30

			if (angDeg == 90) {
				// draw a tilted square
				g.drawBox(pts[i].x, pts[i].y, 25, pts[i].angleOut - Math.PI / 2)
			} else {
				if (angDeg > 90) {
					d = Math.max(20, 30 - (angDeg - 90) / 6) // slightly smaller diameter looks better on large angles
				} else {
				}

				//g.beginFill(0xffffee);
				g.fillStyle = my.theme.clr('ang')
				g.beginPath()
				g.moveTo(pts[i].x, pts[i].y)
				//console.log("angles",i,pts[i].x, pts[i].y, d, pts[i].angleIn, pts[i].angleOut);
				g.arc(pts[i].x, pts[i].y, d, pts[i].angleIn, pts[i].angleOut, false)
				g.closePath()
				g.fill()
				//g.endFill();
			}
			/*
			 if (isAngleKnownQ[i]){
			 angleTextArray[i].text = userAngle(pts[i].getAngle()) + "°";
			 } else {
			 angleTextArray[i].text = angleLabels[i];
			 }
			 */
			//pts[i].drawMe(g);
			let ang = this.userAngle(pts[i].getAngle())

			if (i < 3) {
				angSum += ang
			} else {
				ang = 360 - angSum // make 4th angle so that all add to 360;
				if (ang < 0) ang += 360
			}
			angs[i] = ang
			angDescr += ang + '° + '

			let aMid = (pts[i].angleIn + pts[i].angleOut) / 2

			let txtPt = new Pt(0, 0)
			txtPt.x = pts[i].x + (d + 15) * Math.cos(aMid) - 0
			txtPt.y = pts[i].y + (d + 15) * Math.sin(aMid) - 0
			//txtPt.drawMe(g)
			g.fillStyle = my.theme.clr('ang')
			g.fillText(Math.round(ang) + '°', txtPt.x - 10, txtPt.y + 5, 100)
			g.fill()

			//angleTextArray[i].x = pts[i].x + (d + 15) * Math.cos(aMid) - 25;
			//angleTextArray[i].y = pts[i].y + (d + 15) * Math.sin(aMid) - 10;
		}
		return angs
	}
	drawDiags(g) {
		// draw diagonals
		g.strokeStyle = my.theme.clr('diag')

		let diagCount = 0
		for (let i = 0; i < pts.length - 2; i++) {
			for (let j = i + 2; j < pts.length; j++) {
				if (i == 0 && j == pts.length - 1) {
					// not first to last as that is a side
				} else {
					g.beginPath()
					g.moveTo(pts[i].x, pts[i].y)
					g.lineTo(pts[j].x, pts[j].y)
					g.stroke()
					diagCount++
					//console.log("i,j=" + i, j);
				}
			}
		}
		//console.log("diagCount=" + diagCount);
	}
	setDec(decimals) {
		this.dec = decimals
	}
}

/*
 Quad.prototype.getAngleDeg(i) {
 return round(pts[i].getAngle() * 180. / Math.PI, dec);
 }

 function getAngleBisector(i):Line {
 let ln:Line = new Line(pts[i], new Pt(pts[i].x + 100, pts[i].y)); // horizontal from pt

 trace("getAngleBisector=" + i, pts[i].angleIn * 180 / Math.PI, pts[i].angleOut * 180 / Math.PI);
 let angle:Number = -(pts[i].angleIn + pts[i].angleOut) / 2;

 ln.rotatePtMe(pts[i], angle);
 return ln;
 }
 */
Line.prototype.getLength = function (n) {
	let dx = this.b.x - this.a.x
	let dy = this.b.y - this.a.y
	return Math.sqrt(dx * dx + dy * dy) * this.scaleFactor
}
/*
 function getPerimeter():Number {
 return getLength(0) + getLength(1) + getLength(2);
 }

 function getPerimeterStr() {
 let userPerim:Number = userSide(0) + userSide(1) + userSide(2);
 return Maths.round(userPerim, dec).toString();
 }

 function getScale():Number {
 return scaleFactor;
 }

 function constrainPoints(x0:Number, y0:Number, x1:Number, y1:Number) {
 // bring points within drawing area
 //
 let movedQ = false;
 for (let i = 0; i < pts.length; i++){
 let pt:Pt = pts[i];
 if (pt.x < x0){
 pt.x = x0;
 movedQ = true;
 }
 if (pt.x > x1){
 pt.x = x1;
 movedQ = true;
 }
 if (pt.y < y0){
 pt.y = y0;
 movedQ = true;
 }
 if (pt.y > y1){
 pt.y = y1;
 movedQ = true;
 }
 }

 if (movedQ)
 updateMe();

 return movedQ;
 }


 function makeNotZeroAngle(PointNum) {
 // push corners around to avoid a zero angle

 let movedQ = false;

 let pushDist:Number = 5;
 do {
 let shovedQ = false;
 //let angles = getAngles();
 for (let i = 0; i < my.numPts; i++){
 //let j = (i + 1) % my.numPts;
 //let ang1:Number = Math.round(pts[i].getAngle() * 180 / Math.PI);
 //let ang2:Number = Math.round(pts[j].getAngle() * 180 / Math.PI);
 if (getAngleDeg(i)==0){
 pts[i].x += Maths.randomRange(-pushDist, pushDist);
 pts[i].y += Maths.randomRange(-pushDist, pushDist);
 updateMe();
 shovedQ = true;
 }
 }

 if (shovedQ){
 movedQ = true;
 }

 } while (shovedQ);

 return movedQ;
 }



 */

function Pt(ix, iy) {
	this.x = ix
	this.y = iy

	this.prevx = 0
	this.prevy = 0
	this.prevQ = false

	// assume that point has lines in and out
	this.angleIn = 0
	this.angleOut = 0
}

/*
 function toString() {
 return x.toString() + "," + y.toString();
 }

 function fmt(digits=2) {
 return Maths.fmt(x, digits) + "," + Maths.fmt(y, digits);
 }

 function add(dx, dy):Pt {
 return new Pt(this.x + dx, this.y + dy);
 }

 function addMe(dx, dy) {
 this.x += dx;
 this.y += dy;
 }

 function addPtMe(pt:Pt, factor=1) {
 this.x += pt.x*factor;
 this.y += pt.y*factor;
 }
 */
Pt.prototype.setxy = function (ix, iy) {
	//setPrevPt();
	this.x = ix
	this.y = iy
	this.validPtQ = true
}

Pt.prototype.setPrevPt = function () {
	if (this.validPtQ) {
		this.prevx = this.x
		this.prevy = this.y
		this.prevQ = true
	}
}
/*
 function getPrevPt():Pt {
 return new Pt(prevx, prevy);
 }
 */
Pt.prototype.getAngle = function () {
	return this.angleOut - this.angleIn
}
/*
 function reset() {
 validPtQ = false;
 prevQ = false;
 }

 function hasPrevious() {
 return prevQ;
 }
 */
Pt.prototype.drawMe = function (g) {
	//setPrevPt();
	g.fillStyle = 'rgba(0, 0, 255, 0.3)'
	g.beginPath()
	g.arc(this.x, this.y, 20, 0, 2 * Math.PI, false)
	g.closePath()
	g.fill()
}
Pt.prototype.getAvg = function (pts) {
	let xSum = 0
	let ySum = 0
	for (let i = 0; i < pts.length; i++) {
		xSum += pts[i].x
		ySum += pts[i].y
	}
	let newPt = new Pt(xSum / pts.length, ySum / pts.length)
	newPt.x = xSum / pts.length
	newPt.y = ySum / pts.length
	return newPt
}

Pt.prototype.setAvg = function (pts) {
	this.setPrevPt()
	let newPt = this.getAvg(pts)
	this.x = newPt.x
	this.y = newPt.y
	this.validPtQ = true
}
/*
 function setMin(pts) {
 setPrevPt();
 for (let i = 0; i < pts.length; i++){
 if (pts[i].x < this.x)
 this.x = pts[i].x;
 if (pts[i].y < this.y)
 this.y = pts[i].y;
 }
 validPtQ = true;
 }

 function setMax(pts) {
 setPrevPt();
 for (let i = 0; i < pts.length; i++){
 if (pts[i].x > this.x)
 this.x = pts[i].x;
 if (pts[i].y > this.y)
 this.y = pts[i].y;
 }
 validPtQ = true;
 }
 */
Pt.prototype.interpolate = function (pt1, pt2, f) {
	this.setPrevPt()

	//let p:Point = Point.interpolate(pt1, pt2, f);

	this.x = pt1.x * f + pt2.x * (1 - f)
	this.y = pt1.y * f + pt2.y * (1 - f)
	this.validPtQ = true
}
/*
 function isNear(vsPt:Pt, toler = 0) {
 if (!Maths.isNear(this.x, vsPt.x, toler))
 return false;
 if (!Maths.isNear(this.y, vsPt.y, toler))
 return false;
 return true;
 }

 function lengthTo(toPt:Pt) {
 return Math.sqrt(Math.pow(toPt.x - this.x, 2) + Math.pow(toPt.y - this.y, 2));
 }

 function translateMe(pt:Pt, addQ = true) {
 if (addQ){
 this.x += pt.x;
 this.y += pt.y
 } else {
 this.x -= pt.x;
 this.y -= pt.y
 }
 }
 */
Pt.prototype.translate = function (pt, addQ) {
	addQ = typeof addQ !== 'undefined' ? addQ : true
	let t = new Pt(this.x, this.y)
	t.x = this.x
	t.y = this.y
	if (addQ) {
		t.x += pt.x
		t.y += pt.y
	} else {
		t.x -= pt.x
		t.y -= pt.y
	}
	return t
}

Pt.prototype.multiply = function (fact) {
	return new Pt(this.x * fact, this.y * fact)
}

Pt.prototype.multiplyMe = function (fact) {
	this.x *= fact
	this.y *= fact
}
/*
 function translatePolar(angle, dist):Pt {
 let cosa = Math.cos(angle);
 let sina = Math.sin(angle);
 let xPos = this.x + dist * cosa;
 let yPos = this.y + dist * sina;
 //trace("translatePolar=" + this.x, this.y, xPos, yPos);
 return new Pt(xPos, yPos);
 }

 function rotate(angle):Pt {
 // rotate about (0,0)
 let cosa = Math.cos(angle);
 let sina = Math.sin(angle);
 let xPos = this.x * cosa + this.y * sina;
 let yPos = -this.x * sina + this.y * cosa;
 return new Pt(xPos, yPos);
 }

 function rotateMe(angle) {
 let t:Pt = new Pt(this.x, this.y).rotate(angle);
 this.x = t.x;
 this.y = t.y;
 }

 function setPt(p:Pt) {
 this.x = p.x;
 this.y = p.y;
 }

 function setPolarDeg(radius, angle) {
 //if (angle < 0)
 //	angle += 180;
 let cosa = Math.cos(angle * Math.PI / 180.);
 let sina = Math.sin(angle * Math.PI / 180.);
 this.x = radius * cosa;
 this.y = radius * sina;
 //trace("radius,angle=" + radius,angle,this.x,this.y);

 }

 function inRectangle(r:Rectangle)
 {
 //trace("=" + this.x, this.y, r.x, r.y,r.left,r.bottom);
 if (this.x < r.x) return false;
 if (this.y < r.y) return false;
 if (this.x > r.right) return false;
 if (this.y > r.bottom) return false;
 return true;
 }

 */

function setAngles(pts) {
	let CW = getClockwise(pts)

	let numPoints = pts.length

	let angles = []
	for (let i = 0; i < numPoints; i++) {
		let pt = pts[i]
		let ptm1 = pts[loop(i, 0, numPoints - 1, -1)]
		let ptp1 = pts[loop(i, 0, numPoints - 1, 1)]

		let a1 = Math.atan2(ptm1.y - pt.y, ptm1.x - pt.x)
		let a2 = Math.atan2(ptp1.y - pt.y, ptp1.x - pt.x)
		if (CW == 1) {
			let temp = a1
			a1 = a2
			a2 = temp
		}
		if (a1 > a2) a2 += 2 * Math.PI

		pt.angleIn = a1
		pt.angleOut = a2
	}
}

function getClockwise(pts) {
	// http://debian.fmi.uni-sofia.bg/~sergei/cgsr/docs/clockwise.htm

	let numPoints = pts.length

	let count = 0
	for (let i = 0; i < numPoints; i++) {
		let pt = pts[i]
		let ptm1 = pts[loop(i, 0, numPoints - 1, -1)]
		let ptp1 = pts[loop(i, 0, numPoints - 1, 1)]

		let z = 0
		z += (pt.x - ptm1.x) * (ptp1.y - pt.y)
		z -= (pt.y - ptm1.y) * (ptp1.x - pt.x)
		if (z < 0) {
			count--
		} else if (z > 0) {
			count++
		}
	}

	// count==numPoints is Clockwise, count==-numPoints is CounterClockwise
	// for numPoints=4 can also return 2 (CW and concave); -2 (CCW and concave); 0 self-intersecting
	if (count > 0) return 1
	if (count == 0) return 0
	return -1
}

function getSides(pts) {
	let numPoints = pts.length

	let sides = []
	for (let i = 0; i < numPoints; i++) {
		let pt = pts[i]
		let ptp1 = pts[loop(i, 0, numPoints - 1, 1)]
		sides.push(dist(ptp1.x - pt.x, ptp1.y - pt.y))
	}

	return sides
}

function dist(dx, dy) {
	return Math.sqrt(dx * dx + dy * dy)
}

function loop(currNo, minNo, maxNo, incr) {
	// includes minNo and maxNo
	currNo += incr
	let was = currNo
	let range = maxNo - minNo + 1
	if (currNo < minNo) {
		//trace("w=" + currNo, maxNo-(-currNo+minNo)%range);
		currNo = maxNo - ((-currNo + maxNo) % range)
	}
	if (currNo > maxNo) {
		//trace("y=" + currNo, minNo+(currNo-minNo)%range);
		currNo = minNo + ((currNo - minNo) % range)
	}
	//trace("loop=" + was, currNo);
	return currNo
}

function constrain(min, val, max) {
	return Math.min(Math.max(min, val), max)
}

function Line(pt1, pt2) {
	this.a = pt1
	this.b = pt2
}

Line.prototype.getMidPt = function () {
	return new Pt((this.a.x + this.b.x) / 2, (this.a.y + this.b.y) / 2)
}
/*
 function setMidPt(toPt) {
 let fromPt = getMidPt();

 pt1.addMe( toPt.x - fromPt.x, toPt.y - fromPt.y);
 pt2.addMe( toPt.x - fromPt.x, toPt.y - fromPt.y);

 }

 function getRatioPt(ratio = 0.5) {
 return new Pt(pt1.x * (1 - ratio) + pt2.x * ratio, pt1.y * (1 - ratio) + pt2.y * ratio);
 }

 function rotateMidMe(angle) {
 // mid point
 let midPt = getMidPt();
 //trace("midPt=" + midPt.toString());

 //trace("b=" + pt1.toString());
 pt1.translateMe(midPt, false);
 pt2.translateMe(midPt, false);
 //trace("s=" + pt1.toString());

 pt1.rotateMe(angle);
 pt2.rotateMe(angle);
 //trace("r=" + pt1.toString());

 pt1.translateMe(midPt);
 pt2.translateMe(midPt);
 //trace("a=" + pt1.toString());

 }

 function rotatePtMe(pt, angle) {
 pt1.translateMe(pt, false);
 pt2.translateMe(pt, false);

 pt1.rotateMe(angle);
 pt2.rotateMe(angle);

 pt1.translateMe(pt);
 pt2.translateMe(pt);
 }
 */
Line.prototype.getClosestPoint = function (toPt, inSegmentQ) {
	// find the closest point on the line (nearest to "toPt")
	let AP = toPt.translate(this.a, false)
	let AB = this.b.translate(this.a, false)
	let ab2 = AB.x * AB.x + AB.y * AB.y
	let ap_ab = AP.x * AB.x + AP.y * AB.y
	let t = ap_ab / ab2
	if (inSegmentQ) {
		t = constrain(0, t, 1)
	}
	let closest = this.a.translate(AB.multiply(t))
	return closest
}

Line.prototype.setLen = function (newLen, fromMidQ) {
	fromMidQ = typeof fromMidQ !== 'undefined' ? fromMidQ : true

	let len = this.getLength()

	if (fromMidQ) {
		let midPt = this.getMidPt()
		let halfPt = new Pt(this.a.x - midPt.x, this.a.y - midPt.y)
		halfPt.multiplyMe(newLen / len)

		this.a = midPt.translate(halfPt)
		this.b = midPt.translate(halfPt, false)
	} else {
		let diffPt = new Pt(this.a.x - this.b.x, this.a.y - this.b.y)
		diffPt.multiplyMe(newLen / len)
		this.b = this.a.translate(diffPt, false)
	}
}

Line.prototype.getAngle = function () {
	return Math.atan2(this.b.y - this.a.y, this.b.x - this.a.x)
}
/*
 function clone():Line {
 let ln:Line = new Line();
 ln.a.x = this.a.x;
 ln.a.y = this.a.y;
 ln.b.x = this.b.x;
 ln.b.y = this.b.y;

 return ln;

 }

 function getOffsetLine(dist):Line {
 let ln:Line = new Line(this.a, this.b);
 let angle = this.getAngle();
 angle += Math.PI / 2;

 let xDiff = Math.cos(angle) * dist;
 let yDiff = Math.sin(angle) * dist;

 ln.a.x += xDiff;
 ln.a.y += yDiff;
 ln.b.x += xDiff;
 ln.b.y += yDiff;
 return ln;
 }

 function setPts(pt1, pt2) {
 this.a = pt1;
 this.b = pt2;
 }

 function setAngle(angle) {
 let len = Maths.dist(pt2.x - pt1.x, pt2.y - pt1.y);
 if (len == 0) {
 len = 100;
 pt1.x = pt1.x - (len/2) * Math.cos(angle);
 pt1.y = pt1.y - (len/2) * Math.sin(angle);
 pt2.x = pt1.x + len * Math.cos(angle);
 pt2.y = pt1.y + len * Math.sin(angle);
 } else {
 pt2.x = pt1.x + len * Math.cos(angle);
 pt2.y = pt1.y + len * Math.sin(angle);
 }
 //trace("setAngle=" + angle, pt1.toString(), pt2.toString() );
 }

 function get a() {
 return pt1;
 }

 function set a(value) {
 pt1 = value;
 }

 function get b() {
 return pt2;
 }

 function set b(value) {
 pt2 = value;
 }

 }

 */

CanvasRenderingContext2D.prototype.drawBox = function (midX, midY, radius, angle) {
	//g = this;

	let g = my.can.g
	g.beginPath()

	let pts = [
		[0, 0],
		[Math.cos(angle), Math.sin(angle)],
		[Math.cos(angle) + Math.cos(angle + Math.PI / 2), Math.sin(angle) + Math.sin(angle + Math.PI / 2)],
		[Math.cos(angle + Math.PI / 2), Math.sin(angle + Math.PI / 2)],
		[0, 0],
	]
	for (let i = 0; i < pts.length; i++) {
		if (i == 0) {
			g.moveTo(midX + radius * pts[i][0], midY + radius * pts[i][1])
		} else {
			g.lineTo(midX + radius * pts[i][0], midY + radius * pts[i][1])
		}
	}
	g.stroke()
}

my.drag = { n: 0, onq: false, holdX: 0, holdY: 0 }

my.imgHome = (document.domain == 'localhost' ? '/mathsisfun' : '') + '/numbers/images/'
//s += '<img src="'+ my.imgHome +'bg1.svg">'
//el.style.cursor = 'url('+my.imgHome+'pencil.svg), crosshair'

my.opts = { name: 'user' }
function optGet(name) {
	let val = localStorage.getItem(`mif.${name}`)
	if (val == null) val = my.opts[name]
	return val
}
function optSet(name, val) {
	localStorage.setItem(`mif.${name}`, val)
	my.opts[name] = val
}

function getJSQueryVar(varName, defaultVal) {
	let scripts = document.getElementsByTagName('script')
	let lastScript = scripts[scripts.length - 1]
	let scriptName = lastScript.src

	let bits = scriptName.split('?')
	if (bits.length < 2) return defaultVal

	let query = bits[1]
	console.log('query: ', query)

	// let query = window.location.search.substring(1);
	let vars = query.split('&')
	for (let i = 0; i < vars.length; i++) {
		let pair = vars[i].split('=')
		if (pair[0] == varName) {
			return pair[1]
		}
	}
	return defaultVal
}

// window.addEventListener('storage', themeChg)
// themeChg()

// function themeChg() {
// 	my.theme = localStorage.getItem('theme')
// 	console.log('themeChg to', my.theme)
// 	if (my.theme == 'dark') {
// 		my.noClr = 'black'
// 		my.yesClr = '#036'
// 	} else {
// 		my.noClr = '#f8f8f8'
// 		my.yesClr = '#dfd'
// 	}
// }

class Can {
	constructor(id, wd, ht, ratio) {
		this.ratio = ratio
		this.el = typeof id == 'string' ? document.getElementById(id) : id // id can be element
		this.g = this.el.getContext('2d')
		this.resize(wd, ht)
		return this
	}
	resize(wd, ht) {
		this.wd = wd
		this.ht = ht
		//this.el.style.border = "1px solid black";
		this.el.width = wd * this.ratio
		this.el.style.width = wd + 'px'
		this.el.height = ht * this.ratio
		this.el.style.height = ht + 'px'
		this.g.setTransform(this.ratio, 0, 0, this.ratio, 0, 0)
	}
	clear() {
		this.g.clearRect(0, 0, this.wd, this.ht)
	}
	mousePos(ev) {
		let bRect = this.el.getBoundingClientRect()
		let x = (ev.clientX - bRect.left) * (this.el.width / this.ratio / bRect.width)
		let y = (ev.clientY - bRect.top) * (this.el.height / this.ratio / bRect.height)
		return { x: x, y: y }
	}
}

class Theme {
	constructor() {
		this.theme = localStorage.getItem('theme')
		this.wd = 0
		this.ht = 0
		window.addEventListener('storage', () => this.storeChg())
		window.addEventListener('resize', () => this.resize())
		this.resize()
		this.themeSet()
	}

	clr(id) {
		if (this.theme === 'dark') {
			if (id == 'dotMain') return 'rgba(140, 180, 240, .8)'
			if (id == 'dotHi') return 'rgba(190, 240, 255, .8)'
			if (id == 'dotMid') return 'rgba(255, 255, 255, 1)'
			if (id == 'dotTxt') return 'rgb(87, 225, 121)'
			if (id == 'line') return 'rgb(87, 225, 121)'
			if (id == 'ang') return 'rgba(87, 225, 121, 0.7)'
			if (id == 'diag') return 'rgba(87, 225, 121, 0.7)'
		} else {
			if (id == 'dotMain') return 'rgba(120, 160, 255, .8)'
			if (id == 'dotHi') return 'rgba(50, 60, 200, .8)'
			if (id == 'dotMid') return 'rgba(0, 0, 0, 1)'
			if (id == 'dotTxt') return 'rgba(120, 120, 255, 1)'
			if (id == 'line') return 'rgba(120, 120, 255, 1)'
			if (id == 'ang') return 'rgba(120, 120, 255, 0.7)'
			if (id == 'diag') return 'rgba(120, 120, 255, 0.7)'
		}

		return ''
	}

	resize() {
		my.wd = Math.min(document.documentElement.clientWidth, 600)
		my.ht = 320
		if (my.wd == this.wd && my.ht == this.ht) return

// ht or wd has changed
console.log('resize', my.wd, my.ht)
		this.wd = my.wd
		this.ht = my.ht

		if (my.can) {
			let div = document.getElementById('main')
			div.style.width = my.wd + 'px'
			div.style.height = my.ht + 'px'

			my.can.resize(my.wd, my.ht)
			update()
		}
	}

	storeChg() {
		let theme = localStorage.getItem('theme')
		console.log('storeChg', theme)
		if (this.theme != theme) {
			this.theme = theme
			console.log('theme chg to', this.theme)
			this.themeSet()
		}
	}

	themeSet() {
		// this.lineClr = this.theme == 'dark' ? 'white' : 'black'
		this.bgSet()
	}

	bgSet() {
		let bgImage = this.theme === 'dark' ? 'bg-cloud-dk.svg' : 'bg-cloud-lt.svg'

		let styleHome = (location.hostname == 'localhost' ? '/mathsisfun' : '') + '/images/style/'

		let div = document.getElementById('main')
		if (div) {
			div.style.backgroundImage = `url('${styleHome + bgImage}')`
			div.style.backgroundSize = `cover`
			div.style.backgroundClip = `content-box`
			// div.style.backgroundPosition = `center`
			div.style.backgroundRepeat = `no-repeat`
			console.log('bgSet', this.currentTheme, bgImage, div.style.backgroundImage)
		}
	}
}

class Pop {
	//prettier-ignore
	constructor(id, btns = [ {txt: '&#x2714;', fn: null}, {txt: '&#x2718;', fn: null} ], pre = '' ) {
    this.id = id
    this.btns = btns
    this.openQ = false
    this.div = document.getElementById(this.id)
    this.div.innerHTML = ''
    this.div.classList.add('pop')
	
		// btns 
		this.btnsDiv = document.createElement('div')
		this.btnsDiv.classList.add("btns")

		if (pre) {
			this.preDiv = document.createElement('div')
			this.preDiv.style.display = 'inline-block'
			this.preDiv.style.marginRight = '10px'
			//this.preDiv.style.border = '3px solid blue'
			this.preDiv.innerHTML = pre
			this.btnsDiv.appendChild(this.preDiv)
			console.log('this.preDiv',this.preDiv.style)
		}

    let me = this
    for (let i = 0; i < btns.length; i++) {
			let btn = btns[i]
      let btnDiv = document.createElement('button')
      this.btnsDiv.appendChild(btnDiv)
      btnDiv.classList.add('btn')
      btnDiv.innerHTML = btn.txt
      btnDiv.onclick = function(ev) {
				ev.stopPropagation();
        me.btnClick(i)
      }
    }
		this.div.appendChild(this.btnsDiv)

		// body after btns
		this.bodyDiv = document.createElement('div')
		this.div.appendChild(this.bodyDiv)
    return this
  }
	open() {
		let div = this.div
		div.style.transitionDuration = '0.3s'
		div.style.opacity = 1
		div.style.zIndex = 12

		// centers nicely
		div.style.position = 'fixed'
		div.style.left = '50%'
		div.style.transform = 'translateX(-50%)'

		this.openQ = true
	}
	close() {
		this.div.style.opacity = 0
		this.div.style.zIndex = 1
		this.div.style.left = '-999px'
		this.openQ = false
	}
	btnClick(n) {
		let btn = this.btns[n]
		console.log('btnClick', n, this.btns, btn)
		this.close()

		if (typeof btn.fn === 'function') btn.fn()
	}
	get html() {
		return this.bodyDiv.innerHTML
	}
	set html(s) {
		this.bodyDiv.innerHTML = s
	}
}

class Opt {
	// GET: 	let p = new Opt('p',61).val
	// PUT:		new Opt('p').val = p

	constructor(item, str = '') {
		this.app = 'lib'
		if (document.currentScript && document.currentScript.src) {
			let scriptSrc = document.currentScript.src
			let n = scriptSrc.lastIndexOf('/')
			this.app = scriptSrc.slice(n + 1) // text after last /
			this.app = this.app.split('.')[0] // remove all after any "." including query parms
		}
		console.log('this.app', this.app)

		this.item = item

		this.strQ = typeof item == 'string'
		if (this.strQ) {
			this.id = item
			this.str = str
		} else {
			this.id = item.id
			this.str = item.val
		}

		if (my.opts == undefined) my.opts = []
		my.opts[this.id] = this
	}
	get val() {
		let stored = localStorage.getItem(this.app + '.' + this.id)
		return stored == null ? this.str : stored
	}
	set val(v) {
		localStorage.setItem(this.app + '.' + this.id, v)
		// console.log('Opt save ', this.app + '.' + this.id)
		if (this.strQ) this.str = v
	}
}

class UI {
	// Also need Opt()
	// see numbers/images/smart-blocks.js
	//  my.levels = [  { name: 'Beginner', type: 'easy', blankN: 19 },  ..., ]
	// my.lvlUI = new UI({ id: 'lvlUI', tag: 'radio', sels: my.levels, lbl: 'Level:' })
	//s += wrap({ id: '', tag: 'div', cls: 'sect', style: 'padding: 5px; font: 14px Verdana;' }, my.lvlUI.html)
	// 	my.dropLenSld = new UI({ id: 'dropLenSld', tag: 'sld', lbl: 'Drop Length (px):', lims: [1, 40, 1], val: 10 })
	// my.timeUI = new UI({ id: 'timeUI', tag: 'sel', sels: my.times, lbl: 'Workout Time:' })

	constructor({ id = '', tag = 'sld', sels = [], lims = [0, 100, 1], val = '', style = '', valQ = true, lbl = '', fn = '' }, ...mores) {
		this.id = id
		this.tag = tag
		this.sels = sels
		this.lims = lims
		// this.val = val
		this.lbl = lbl
		this.style = style
		this.updatingQ = false
		this.valShowQ = valQ
		if (tag == 'sel') this.valShowQ = false
		this.fn = fn
		this.opt = new Opt(this)

		let stored = this.opt.val
		// use stored, if no stored, use val, if no val then use first
		// this.value = stored == null ? val : stored
		this.value = stored == null ? (val !== '' ? val : this.sels[0]?.name || '') : stored

		console.log('UI', id, this.val)

		this.sel = this.sels[this.n]
	}
	get n() {
		for (let i = 0; i < this.sels.length; i++) {
			let sel = this.sels[i]
			if (this.value == sel.name) return i
		}
		return 0
	}
	get item() {
		for (let i = 0; i < this.sels.length; i++) {
			let sel = this.sels[i]
			if (this.value == sel.name) return sel
		}
		return null
	}
	get html() {
		console.log('sels', this.sels)

		let s = ''
		//s += wrap({ id: this.id, tag: 'radio', style: 'font: 18px Arial; text-align:center;', opts: this.sels, txt: this.value, lbl: this.lbl, fn: "my.opts['" + this.id + "'].item.onChg" })
		if (this.sels && this.sels.length > 0) {
			this.sels.forEach((sel) => {
				if (!sel.descr) sel.descr = sel.name
			})
		}

		switch (this.tag) {
			case 'radio':
				if (this.lbl.length > 0) s += '<label class="label">' + this.lbl + ' '
				for (let i = 0; i < this.sels.length; i++) {
					let chk = ''
					let idi = this.id + i
					let sel = this.sels[i]
					if (sel.name == this.value) chk = 'checked'

					s += '<div style="display:inline-block; white-space: nowrap;">'
					s += '<input id="' + idi + '" type="radio" name="' + this.id + '" value="' + sel.name + '" onclick="my.opts[\'' + this.id + '\'].item.onChg(this.value);" ' + chk + ' >'
					s += '<label for="' + idi + '"  onclick="my.opts[\'' + this.id + '\'].item.onChg(this.value);">'
					s += sel.name + '</label>&nbsp;'
					s += '</div>'
				}
				console.log('radio', this.sels)
				break

			case 'sel':
				// for fixed width labels to get alignment
				let fixedLabelQ = false
				let lblStyle = fixedLabelQ ? 'display:inline-block; width:100px; text-align:right; margin-right:5px;' : ''

				if (this.lbl.length > 0) s += '<label style="' + lblStyle + '" class="label" for="' + this.id + '">' + this.lbl + ' ' + '</label>'

				s += '<select id="' + this.id + '" class="select" onchange="my.opts[\'' + this.id + '\'].item.onChg(this.value)";>'
				for (let i = 0; i < this.sels.length; i++) {
					let sel = this.sels[i]
					let idStr = this.id + i
					let chkStr = sel.name == this.value ? ' selected ' : ''
					s += '<option id="' + idStr + '" value="' + sel.name + '"' + chkStr + '>' + sel.descr + '</option>\n'
				}
				s += '</select>'
				// if (this.lbl.length > 0) s += '</label>'
				break

			case 'sld':
				let txt = 'min="' + this.lims[0] + '" max="' + this.lims[1] + '" step="' + this.lims[2] + '", value="' + this.value + '"'
				s += wrap({ id: this.id, tag: 'sld', style: '', lbl: this.lbl, txt: txt, fn: "my.opts['" + this.id + "'].item.onChg(this.value)" })
				s += '<span id="' + this.id + '0" style="display: inline-block; width:40px;">' + this.value + '</span>'
				break

			case 'inp':
				s += wrap({ id: this.id, tag: 'inp', style: this.style, lbl: this.lbl, fn: "my.opts['" + this.id + "'].item.onChg(this.value)" }, this.value)
				break

			case 'out':
				s += wrap({ id: this.id, tag: 'out', style: this.style, lbl: this.lbl, fn: "my.opts['" + this.id + "'].item.onChg(this.value)" }, this.value)
				break
		}

		return s
	}

	get val() {
		return this.value
	}
	set val(v) {
		console.log('set val', this.id, v)
		this.value = v

		// call Opt, but prevent mutual update loop
		if (!this.updatingQ) {
			this.updatingQ = true
			my.opts[this.id].val = this.value
		}
		this.updatingQ = false

		let div = document.getElementById(this.id)
		if (div == null) {
			// not on page yet
		} else {
			div.value = this.value
			//console.log(' div.value',  div.value)
			if (this.valShowQ) {
				if (this.tag === 'inp' || this.tag === 'out') div.innerHTML = this.value
				if (this.tag === 'sld') document.getElementById(`${this.id}0`).innerHTML = this.value
			}
		}
	}
	onChg(v) {
		console.log('onChg', v)
		this.value = v
		this.sel = this.sels[this.n]
		my.opts[this.id].val = this.value
		if (this.valShowQ) document.getElementById(this.id + '0').innerHTML = this.value
		//document.getElementById(this.id).value = this.value
		if (this.fn) this.fn()
	}
	update() {
		let el = document.getElementById(this.id)
		if (el) el.value = this.value

		if (this.valShowQ) {
			if (this.tag === 'inp' || this.tag === 'out') el.innerHTML = this.value
			if (this.tag === 'sld') document.getElementById(`${this.id}0`).innerHTML = this.value
		}
		console.log('update', this)
	}
	save() {
		console.log('save', this.id, this.val)
	}
	next() {
		if (this.sels.length === 0) return // No selections available

		let currentIndex = this.n
		let nextIndex = (currentIndex + 1) % this.sels.length
		let nextSel = this.sels[nextIndex]

		// Update the value and trigger change
		this.val = nextSel.name
		this.onChg(nextSel.name)

		return nextSel
	}
}

function docInsert(s) {
	let div = document.createElement('div')
	div.innerHTML = s
	let script = document.currentScript
	script.parentElement.insertBefore(div, script) // Add the newly-created div before script location
}

function wrap({ id = '', cls = '', pos = 'rel', style = '', txt = '', tag = 'div', lbl = '', fn = '', extra = '', img = '', opts = [], aria = '' }, ...mores) {
	let s = '\n'

	txt += mores.join('')

	let noProp = 'event.stopPropagation(); '

	let tags = {
		btn: {
			stt: `<button ${extra}${fn ? ` onclick="${noProp + fn}"` : ''}`,
			cls: 'btn',
			fin: `>${img ? `<img src="${img}" style="display:inline-block;vertical-align:middle;">` : ''}${txt}</button>`,
		},
		can: { stt: '<canvas ' + extra, cls: '', fin: '></canvas>' },
		div: { stt: `<div ${extra}${fn ? ` onclick="${fn}"` : ''}`, cls: '', fin: ` >${txt}</div>` },
		edit: { stt: `<textarea ${extra} onkeyup="${fn}" onchange="${fn}"`, cls: '', fin: ` >${txt}</textarea>` },
		inp: {
			stt: `<input value="${txt}"${fn ? ` oninput="${fn}" onchange="${fn}"` : ''} ${extra}`,
			cls: 'input',
			fin: `>${lbl ? '</label>' : ''}`,
		},
		out: { stt: `<span ${extra}`, cls: 'output', fin: ` >${txt}</span>${lbl ? '</label>' : ''}` },
		radio: { stt: `<div ${extra}`, cls: 'radio', fin: '>\n' },
		sel: {
			stt: `<select ${extra}${fn ? ` onchange="${fn}"` : ''}`,
			cls: 'select',
			fin: '>\n',
		},
		sld: {
			stt: `<input ${extra} type="range" ${txt} oninput="${noProp + fn}" onchange="${noProp + fn}"`,
			cls: 'select',
			fin: lbl ? '</label>' : `<span id="${id}0">0</span>`,
		},
	}

	let type = tags[tag] || tags.div

	if (lbl) s += `<label class="label">${lbl} `

	s += type.stt

	if (!cls) cls = type.cls
	if (tag === 'div' && fn) style += ' cursor:pointer;'

	if (id) s += ` id="${id}"`
	if (cls) s += ` class="${cls}"`
	if (aria) s += ` aria-label="${aria}"`
	if (pos === 'dib') s += ` style="position:relative;display:inline-block;${style}"`
	else if (pos === 'rel') s += ` style="position:relative;${style}"`
	else if (pos === 'abs') s += ` style="position:absolute;${style}"`

	s += type.fin

	// Radio group
	if (tag === 'radio') {
		for (let i = 0; i < opts.length; i++) {
			let opt = opts[i]
			let idi = id + i
			let chk = opt.name === txt ? 'checked' : ''
			s += `<div style="display:inline-block;white-space:nowrap;">`
			s += `<input id="${idi}" type="radio" name="${id}" value="${opt.name}" onclick="${fn}(${i});" ${chk}>`
			s += `<label for="${idi}" onclick="${fn}(${i});">${opt.name}</label>&nbsp;`
			s += `</div>`
		}
		s += '</div>'
	}

	// Select dropdown
	if (tag === 'sel') {
		for (let i = 0; i < opts.length; i++) {
			let opt = opts[i]
			let idStr = id + i
			let chkStr = opt.name === txt ? ' selected' : ''
			let descr = opt.descr ?? opt.name
			s += `<option id="${idStr}" value="${opt.name}"${chkStr}>${descr}</option>\n`
		}
		s += '</select>'
		if (lbl) s += '</label>'
	}

	s += '\n'
	return s.trim()
}
init()
