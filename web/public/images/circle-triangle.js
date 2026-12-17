// "Unit Circle and Triangle" by Rod Pierce
// http://localhost/mathsisfun/app.html?folder=algebra&file=circle-triangle
// https://www.mathsisfun.com/algebra/images/circle-triangle.js

let my = {}

function init() {
	let version = '0.852'

	resize()
	window.addEventListener('resize', resize)
	//my.theme = localStorage.getItem('theme')

	let s = wrap(
		{ cls: 'js' },
		'<canvas id="canvasId" style="z-index:1; "></canvas>',

		wrap(
			{ pos: 'rel', style: ' margin:-20px auto 5px auto; text-align:center;' },
			wrap({ id: 'circleBtn', tag: 'btn', style: 'width:95px;', fn: 'toggleCircle()' }, 'Circle'),
			wrap({ id: 'coordBtn', tag: 'btn', cls: 'btn lo', style: 'width:95px;', fn: 'toggleCoord()' }, 'Coords'),
			wrap({ id: 'quadBtn', tag: 'btn', cls: 'btn lo', style: 'width:95px;', fn: 'toggleQuad()' }, 'Quadrants'),
			wrap({ id: 'angBtn', tag: 'btn', cls: 'btn lo', style: 'width:95px;', fn: 'toggleAngles()' }, 'Angles'),
			wrap({ id: 'degBtn', tag: 'btn', style: 'width:95px;', fn: 'toggleDeg()' }, 'Degrees')
		),
		'<div id="warn" style="font: 10pt arial; font-weight: bold; color: #6600cc; text-align:center;">Values are to 3 places only</div>',
		wrap({ cls: 'copyrt' }, `&copy; 2025 Rod Pierce  v${version}`)
	)

	docInsert(s)

	my.theme = new Theme()

	my.can = new Can('canvasId', my.wd, my.ht, 2)

	my.angle = 1.0

	my.coordsQ = false
	my.quadQ = false
	my.anglesQ = false
	my.sixQ = false
	my.degQ = true
	my.circleQ = true

	// key angles
	my.angles = [
		[0, 0, 1, '1,0', 1],
		[30, 1, 6, '+3+1', 1],
		[45, 1, 4, '+2+2', 1],
		[60, 1, 3, '+1+3', 1],
		[90, 1, 2, '0,1', 2],
		[120, 2, 3, '-1+3', 2],
		[135, 3, 4, '-2+2', 2],
		[150, 5, 6, '-3+1', 2],
		[180, 1, 1, '-1,0', 3],
		[210, 7, 6, '-3-1', 3],
		[225, 5, 4, '-2-2', 3],
		[240, 4, 3, '-1-3', 3],
		[270, 3, 2, '0,-1', 4],
		[300, 5, 3, '+1-3', 4],
		[315, 7, 4, '+2-2', 4],
		[330, 11, 6, '+3-1', 4],
		[360, 2, 1, '', 4],
	]

	my.quadrants = [
		['I', 1, 1],
		['II', -1, 1],
		['III', -1, -1],
		['IV', 1, -1],
	]

	let el = my.can.el
	el.addEventListener('touchmove', ontouchmove, false)
	el.addEventListener('mousemove', onmousemove, false)

	update()
}

function onmousemove(e) {
	//document.getElementById("dbg").innerHTML += "Dbg: (" + e.clientX + "," + e.clientY + ")";

	let rect = my.can.el.getBoundingClientRect()

	let x0 = e.clientX - rect.left - my.circleX
	let y0 = e.clientY - rect.top - my.circleY

	my.angle = Math.atan2(-y0, x0)
	if (my.angle < 0) my.angle += 2 * Math.PI

	update()
}

function ontouchmove(ev) {
	//Assume only one touch/only process one touch even if there's more
	let touch = ev.targetTouches[0]
	ev.clientX = touch.clientX
	ev.clientY = touch.clientY
	ev.touchQ = true
	onmousemove(ev)

	ev.preventDefault()
}

function toggleCoord() {
	my.coordsQ = !my.coordsQ
	toggleBtn('coordBtn', my.coordsQ)
	update()
}

function toggleQuad() {
	my.quadQ = !my.quadQ
	toggleBtn('quadBtn', my.quadQ)
	update()
}

function toggleAngles() {
	my.anglesQ = !my.anglesQ
	toggleBtn('angBtn', my.anglesQ)
	update()
}

function toggleSix() {
	my.sixQ = !my.sixQ
	toggleBtn('sixBtn', my.sixQ)
	update()
}

function toggleDeg() {
	if (my.degQ) {
		my.degQ = false
		document.getElementById('degBtn').innerHTML = 'Radians'
	} else {
		my.degQ = true
		document.getElementById('degBtn').innerHTML = 'Degrees'
	}
	update()
}

function toggleCircle() {
	if (my.circleQ) {
		my.circleQ = false
		document.getElementById('circleBtn').innerHTML = 'Angles'
	} else {
		my.circleQ = true
		document.getElementById('circleBtn').innerHTML = 'Circle'
	}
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

function resize() {
	console.log('resize', my)
	my.wd = Math.min(document.documentElement.clientWidth, 440)
	my.ht = my.wd + 70

	my.circleRad = (my.wd / 2) -45
	my.circleX = my.wd / 2
	my.circleY = my.circleX + 65
  if (my.can) {
    my.can.resize(my.wd,my.ht)
    update()
  }
  
}

function update() {
	my.can.clear()

	anglesCalc()

	if (my.circleQ) {
		drawRing('circle')
	} else {
		drawRing('compass')
	}

	drawAngle()

	if (my.coordsQ) drawCoords()
	if (my.quadQ) drawQuadrants()
	if (my.anglesQ) drawAngles()
}

function drawQuadrants() {
	let g = my.can.g
	for (let i = 0; i < 4; i++) {
		g.font = '29px Arial'
		g.textAlign = 'center'
		g.fillStyle = '#aaaaaa'
		g.fillText(my.quadrants[i][0], my.circleX + my.quadrants[i][1] * 50, my.circleY - my.quadrants[i][2] * 50)
	}
}

function anglesCalc() {
	my.angleSnap = Math.floor(angleDeg(my.angle, true))
	my.angle = (my.angleSnap * Math.PI) / 180 // make the radian my.angle the same (tick, tick style)

	my.fs = [to3Dig(Math.sin(my.angle)), to3Dig(Math.cos(my.angle)), to3Dig(Math.tan(my.angle))]
	if (my.angleSnap % 90 == 0) {
		// integer degrees can be at exact right angles, but radians rounded off will not be
		switch (my.angleSnap) {
			case 0:
				my.fs = [0, 1, 0]
				break
			case 90:
				my.fs = [1, 0, 'undefined']
				break
			case 180:
				my.fs = [0, -1, 0]
				break
			case 270:
				my.fs = [-1, 0, 'undefined']
				break
			case 360:
				my.fs = [0, 1, 0]
				break
			default:
		}
	}
}

function drawAngle() {
	let cirClr = '#ff00ff'
	let lowClr = '#aaaaaa'

	let cX = Math.cos(my.angle) * my.circleRad
	let cY = -Math.sin(my.angle) * my.circleRad
	let tanLen = -Math.tan(my.angle) * my.circleRad

	let angDisplay = ''
	if (!my.degQ) {
		angDisplay = to3Dig(my.angle)
	} else {
		angDisplay = my.angleSnap + '°'
	}
	let g = my.can.g

	g.font = '18px Arial'
	g.textAlign = 'center'
	g.fillStyle = my.theme.clr('cos')
	g.fillText('cos(' + angDisplay + ') = ' + my.fs[1], my.circleX, 20, my.wd)
	g.fillStyle = my.theme.clr('sin')
	g.fillText('sin(' + angDisplay + ') = ' + my.fs[0], my.circleX, 45, my.wd)
	g.fillStyle = my.theme.clr('tan')
	g.fillText('tan(' + angDisplay + ') = ' + my.fs[2], my.circleX, 70, my.wd)

	g.lineJoin = 'round'

	// radius
	g.beginPath()
	g.lineWidth = 2
	g.strokeStyle = lowClr
	g.moveTo(my.circleX, my.circleY)
	g.lineTo(my.circleX + cX, my.circleY + cY)
	g.stroke()
	//g.closePath();

	// axes
	//g.lineStyle(2, lowClr, 1);
	g.beginPath()
	g.lineWidth = 1
	g.strokeStyle = cirClr
	g.moveTo(my.circleX, my.circleY + my.circleRad + 10)
	g.lineTo(my.circleX, my.circleY - my.circleRad - 10)
	g.moveTo(my.circleX + my.circleRad + 10, my.circleY)
	g.lineTo(my.circleX - my.circleRad - 10, my.circleY)
	g.stroke()

	switch (my.angleSnap) {
		case 90:
			g.drawBox(my.circleX, my.circleY - 25, 25, 0)
			break
		case 360:
			g.arc(my.circleX, my.circleY, 30, 0, Math.PI * 2)
			g.stroke()
			break
		default:
			g.arc(my.circleX, my.circleY, 30, 0, -my.angle, true)
			g.stroke()
	}

	if (!my.sixQ) {
		fnLineDraw(0, 0, cX, 0, my.theme.clr('cos'), -3, my.fs[1])
		fnLineDraw(cX, 0, 0, cY, my.theme.clr('sin'), 0, my.fs[0])
		let tanLbl = Math.abs(my.fs[2]) < 2 ? my.fs[2] : ''
		fnLineDraw(cX, cY, -tanLen * Math.sin(my.angle), -cY, my.theme.clr('tan'), 0, tanLbl)
	} else {
		let secWd = (1 / Math.cos(my.angle)) * my.circleRad
		let cscHt = -(1 / Math.sin(my.angle)) * my.circleRad

		fnLineDraw(0, 1, secWd, 0, '#44ff44', 14, 'sec')
		fnLineDraw(cX, cY, -cX, -cY + cscHt, '#aabbff', 0, 'cot')
		fnLineDraw(0, 0, 0, cscHt, '#ff00aa', 0, 'csc')
		// draw main functions last so they overwrite if needed
		fnLineDraw(cX, 0, 0, cY, my.theme.clr('sin'), 0, 'sin')
		fnLineDraw(cX, cY, -tanLen * Math.sin(my.angle), -cY, my.theme.clr('tan'), 0, 'tan')
		fnLineDraw(0, 0, cX, 0, my.theme.clr('cos'), -3, 'cos')
	}
}

function fnLineDraw(x, y, dx, dy, clr, txtY, lbl) {
	let g = my.can.g

	g.beginPath()
	g.lineWidth = 2
	g.strokeStyle = clr
	g.moveTo(my.circleX + x, my.circleY + y)
	g.lineTo(my.circleX + x + dx, my.circleY + y + dy)
	g.stroke()
	g.closePath()

	g.font = '18px Arial'
	g.strokeStyle = my.theme.clr('bg')

	//g.strokeStyle = 'hsla(0,100%,100%,0.5)'
	g.miterLimit = 2
	g.lineJoin = 'circle'
	g.lineWidth = 3
	g.strokeText(lbl, my.circleX + x + dx / 2, my.circleY + y + dy / 2 + txtY)
	g.fillStyle = clr
	g.fillText(lbl, my.circleX + x + dx / 2, my.circleY + y + dy / 2 + txtY)
}
function angleDeg(angleRad, snap90sQ) {
	let angle = (angleRad * 180.0) / Math.PI

	if (snap90sQ) {
		// snaps
		if (angle <= 1 || angle >= 359) angle = 360
		if (angle >= 89 && angle < 92) angle = 90
		if (angle >= 179 && angle < 182) angle = 180
		if (angle >= 269 && angle < 272) angle = 270
	}

	return angle
}

function angleName(angleRad) {
	let s = ''

	let angDeg = angleDeg(angleRad, true)
	angDeg = Math.floor(angDeg)

	if (angDeg < 90) {
		s = 'Acute Angle'
	}
	if (angDeg == 90) {
		s = 'Right Angle'
	}
	if (angDeg > 90) {
		s = 'Obtuse Angle'
	}
	if (angDeg == 180) {
		s = 'Straight Angle'
	}
	if (angDeg > 180) {
		s = 'Reflex Angle'
	}
	if (angDeg == 360) {
		s = 'Full Rotation'
	}
	return s
}

function drawRing(ringType) {
	let g = my.can.g

	switch (ringType) {
		case 'circle':
			g.strokeStyle = 'darkblue'
			g.lineWidth = 2
			g.beginPath()
			g.arc(my.circleX, my.circleY, my.circleRad, 0, 2 * Math.PI)
			g.stroke()

			break
		case 'compass':
			drawCompass(g, my.circleX, my.circleY, my.circleRad - 3, 6)
			break
		default:
	}
}

function drawCoords() {
	let g = my.can.g

	let clr = my.theme.clr('hi')

	for (let i = 0; i < my.angles.length; i++) {
		let quadrant = my.angles[i][4]
		let angle = (Math.PI * my.angles[i][1]) / my.angles[i][2]

		let deg = my.angles[i][0]
		let majorQ = deg % 90 == 0

		// angles on circle
		if (i < my.angles.length - 1) {
			// not last angle (2pi)
			//document.getElementById("dbg").innerHTML += "drawCoords: (" + deg + "," + angle + ")";

			let angX = Math.cos(angle) * my.circleRad
			let angY = -Math.sin(angle) * my.circleRad
			//document.getElementById("dbg").innerHTML += "drawCoords: (" + angX + "," + angY + ")";

			g.fillStyle = my.theme.clr('hi')
			g.beginPath()
			g.arc(my.circleX + angX, my.circleY + angY, 3, 0, 2 * Math.PI)
			g.fill()

			angX = Math.cos(angle) * (my.circleRad + 22)
			angY = -Math.sin(angle) * (my.circleRad + 22)

			let coordCode = my.angles[i][3]

			if (majorQ) {
				g.fillStyle = my.theme.clr('hi')
				g.font = '15px Arial'
				g.textAlign = 'center'
				g.fillText(coordCode, my.circleX + angX, my.circleY + angY)
			} else {
				let currX = my.circleX + angX
				let currY = my.circleY + angY
				switch (quadrant) {
					case 1:
						currX -= 15
						break
					case 2:
						currX -= 35
						break
					case 3:
						currX -= 55
						break
					case 4:
						currX -= 5
						break
				}

				g.fillStyle = my.theme.clr('hi')
				g.font = '15px Arial'
				g.textAlign = 'center'
				g.fillText('(', currX, currY)

				currX += 10

				for (let j = 0; j < 2; j++) {
					if (j > 0) {
						g.font = '15px Arial'
						g.fillText(',', currX, currY)
						currX += 12
					}

					let pmStr = coordCode.charAt(j * 2)

					let plusQ = true
					if (pmStr == '-') {
						plusQ = false
						currX += 10
					}
					let typStr = coordCode.charAt(1 + j * 2)
					let wid = 0

					switch (typStr) {
						case '1':
							drawFrac(g, plusQ, '1', '2', currX, currY - 3, clr)
							//fracBmp = new A1Img();
							wid = 12
							break
						case '2':
							drawFrac(g, plusQ, '√2', '2', currX, currY - 3, clr)
							wid = 12
							break
						case '3':
							drawFrac(g, plusQ, '√3', '2', currX, currY - 3, clr)
							wid = 12
							break
						default:
					}
					currX += wid
				}
				g.font = '15px Arial'
				g.fillText(')', currX, my.circleY + angY)
			}
		}
	}
}

function drawAngles() {
	let g = my.can.g

	for (let i = 0; i < my.angles.length; i++) {
		let angle = (Math.PI * my.angles[i][1]) / my.angles[i][2]

		let deg = my.angles[i][0]

		// angles on circle
		if (i < my.angles.length - 1) {
			// not last angle (2pi)
			//document.getElementById("dbg").innerHTML += "drawCoords: (" + deg + "," + angle + ")";

			let angX = Math.cos(angle) * my.circleRad
			let angY = -Math.sin(angle) * my.circleRad
			//document.getElementById("dbg").innerHTML += "drawCoords: (" + angX + "," + angY + ")";

			g.fillStyle = my.theme.clr('txt')
			g.beginPath()
			g.arc(my.circleX + angX, my.circleY + angY, 3, 0, 2 * Math.PI)
			g.fill()

			angX = Math.cos(angle) * (my.circleRad - 22)
			angY = -Math.sin(angle) * (my.circleRad - 22)
			if (my.degQ) {
				g.fillStyle = my.theme.clr('txt')
				g.font = '15px Arial'
				g.textAlign = 'center'

				g.fillText(deg.toString() + '°', my.circleX + angX, my.circleY + angY + 5)
			} else {
				let numer = my.angles[i][1]
				let denom = my.angles[i][2]

				if (numer == '1') numer = ''
				if (numer != '0') numer += 'π'
				if (denom == '1') {
					g.fillStyle = my.theme.clr('txt')
					g.font = '15px Arial'
					g.textAlign = 'center'
					g.fillText(numer, my.circleX + angX, my.circleY + angY)
				} else {
					drawFrac(g, true, numer, denom, my.circleX + angX, my.circleY + angY, my.theme.clr('txt'))
				}
			}
		}
	}
}

function drawFrac(g, plusQ, numer, denom, xp, yp, clr = 'blue') {
	g.fillStyle = clr
	g.font = '17px Arial'
	g.textAlign = 'center'

	if (plusQ) {
		//g.fillText("+", xp-14, yp+4);
	} else {
		g.fillText('-', xp - 14, yp + 4)
	}

	g.font = '12px Arial'

	let up = 3
	let dn = 12
	g.fillText(numer, xp, yp - up)
	g.fillText(denom, xp, yp + dn)

	g.strokeStyle = clr
	g.beginPath()
	g.lineWidth = 1
	g.moveTo(xp - 8, yp)
	g.lineTo(xp + 8, yp)
	g.stroke()
}

/** Libraries **/

function to3Dig(x) {
	return Math.floor(x * 1000 + 0.5) / 1000
}

CanvasRenderingContext2D.prototype.drawBox = function (midX, midY, radius, angle) {
	let g = this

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

function drawCompass(g, x, y, tickRadius) {
	let tickLen = 15

	g.strokeStyle = '#444444'
	g.lineWidth = 2

	for (let i = 0; i < 360; i += 15) {
		g.beginPath()

		let angle = (i * Math.PI) / 180
		if (i % 90) g.strokeStyle = '#888888'

		let cX = x + Math.cos(angle) * tickRadius
		let cY = y - Math.sin(angle) * tickRadius
		g.moveTo(cX, cY)

		cX = x + Math.cos(angle) * (tickRadius + tickLen)
		cY = y - Math.sin(angle) * (tickRadius + tickLen)
		g.lineTo(cX, cY)

		g.stroke()

		g.beginPath()
		cX = x + Math.cos(angle) * (tickRadius + tickLen + 14) + 0
		cY = y - Math.sin(angle) * (tickRadius + tickLen + 14) + 5
		g.font = '12px Arial'
		g.fillText(i + '°', cX, cY, 100)
		// g.fill()
	}
}

class Theme {
	constructor() {
		this.theme = localStorage.getItem('theme')
		window.addEventListener('storage', () => this.storeChg())

		this.themeSet()
	}

	clr(id) {
		if (id == 'sin') return this.theme === 'dark' ? '#44dd44' : '#44aa44'
		if (id == 'cos') return this.theme === 'dark' ? '#88ccff' : '#0000ff'
		if (id == 'tan') return this.theme === 'dark' ? '#aaaaaa' : '#aaaaaa'
		if (id == 'txt') return this.theme === 'dark' ? 'orange' : '#aa3300'
		if (id == 'bg') return this.theme === 'dark' ? 'black' : 'white'
		if (id == 'hi') return this.theme === 'dark' ? 'orange' : 'orange'

		return ''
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
		this.lineClr = this.theme == 'dark' ? 'white' : 'black'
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

function docInsert(s) {
	let div = document.createElement('div')
	div.innerHTML = s
	let script = document.currentScript
	script.parentElement.insertBefore(div, script) // Add the newly-created div before script location
}

class Can {
	constructor(id, wd, ht, ratio) {
		this.id = id
		this.ratio = ratio
		this.el = document.getElementById(id)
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
		let mouseX = (ev.clientX - bRect.left) * (this.el.width / this.ratio / bRect.width)
		let mouseY = (ev.clientY - bRect.top) * (this.el.height / this.ratio / bRect.height)
		return [mouseX, mouseY]
	}
}

function wrap({ id = '', cls = '', pos = 'rel', style = '', txt = '', tag = 'div', lbl = '', fn = '', opts = [] }, ...mores) {
	let s = ''
	s += '\n'

	txt += mores.join('')

	//if (cls.includes('input')) tag = 'inp'   // NB: remove? use tag instead?, but cls:'input'looks good with cls:'output'

	s +=
		{
			btn: () => {
				if (cls.length == 0) cls = 'btn'
				return '<button onclick="' + fn + '"'
			},
			can: () => '<canvas',
			div: () => {
				let s = '<div'
				s += fn.length > 0 ? ' onclick="' + fn + '" ' : ''
				style += fn.length > 0 ? ' cursor:pointer;' : ''
				return s
			},
			edit: () => {
				let s = ''
				s += lbl.length > 0 ? '<label class="label">' + lbl + ' ' : ''
				s += '<textarea onkeyup="' + fn + '" onchange="' + fn + '"'
				return s
			},
			inp: () => {
				if (cls.length == 0) cls = 'input'
				let s = ''
				s += lbl.length > 0 ? '<label class="label">' + lbl + ' ' : ''
				s += '<input value="' + txt + '"'
				s += fn.length > 0 ? '  oninput="' + fn + '" onchange="' + fn + '"' : ''
				return s
			},
			out: () => {
				pos = 'dib'
				if (cls.length == 0) cls = 'output'
				let s = ''
				s += lbl.length > 0 ? '<label class="label">' + lbl + ' ' : ''
				s += '<span '
				return s
			},
			radio: () => {
				if (cls.length == 0) cls = 'radio'
				return '<div '
			},
			sel: () => {
				if (cls.length == 0) cls = 'select'
				let s = ''
				s += lbl.length > 0 ? '<label class="label">' + lbl + ' ' : ''
				s += '<select '
				s += fn.length > 0 ? '  onchange="' + fn + '"' : ''
				return s
			},
			sld: () => '<input type="range" ' + txt + ' oninput="' + fn + '" onchange="' + fn + '"',
		}[tag]() || ''

	if (id.length > 0) s += ' id="' + id + '"'
	if (cls.length > 0) s += ' class="' + cls + '"'
	if (pos == 'dib') s += ' style="position:relative; display:inline-block;' + style + '"'
	if (pos == 'rel') s += ' style="position:relative; ' + style + '"'
	if (pos == 'abs') s += ' style="position:absolute; ' + style + '"'

	s +=
		{
			btn: () => '>' + txt + '</button>',
			can: () => '></canvas>',
			div: () => ' >' + txt + '</div>',
			edit: () => ' >' + txt + '</textarea>',
			inp: () => '>' + (lbl.length > 0 ? '</label>' : ''),
			out: () => ' >' + txt + '</span>' + (lbl.length > 0 ? '</label>' : ''),
			radio: () => {
				let s = ''
				s += '>\n'
				for (let i = 0; i < opts.length; i++) {
					let chk = ''
					if (i == 0) chk = 'checked'
					let idi = id + i
					let lbl = opts[i]
					s += '<input id="' + idi + '" type="radio" name="' + id + '" value="' + lbl.name + '" onclick="' + fn + '(' + i + ');" ' + chk + ' >'
					s += '<label for="' + idi + '">' + lbl.name + ' </label>'
				}
				s += '</div>'
				return s
			},
			sel: () => {
				let s = ''
				s += '>\n'
				for (let i = 0; i < opts.length; i++) {
					let opt = opts[i]
					let idStr = id + i
					let chkStr = opt.descr == txt ? ' selected ' : ''
					s += '<option id="' + idStr + '" value="' + opt.name + '"' + chkStr + '>' + opt.descr + '</option>\n'
				}
				s += '</select>'
				if (lbl.length > 0) s += '</label>'
				return s
			},
			sld: () => '>',
		}[tag]() || ''

	s += '\n'

	//console.log('wrap', s + '\n')

	return s.trim()
	//return s
}
init()
