// "Unit Circle and Sine" by Rod Pierce
// http://localhost/mathsisfun/app.html?folder=algebra&file=circle-sine
// https://www.mathsisfun.com/algebra/images/circle-sine.js
//let my = {}
let my = {}

function init() {
	let version = '0.861'
	let wd = 640
	let ht = 360
	// my.circleX = my.wd / 2

	my.sinClr = '#ff8888'
	my.cosClr = '#0000ff'
	my.tanClr = '#88dd88'
	my.lineClr = '#aaaaff'
	my.txtClr = 'orange'

	// my.theme = localStorage.getItem('theme')

	let s = ''
	s += '<div id="main" style="position:relative; width:' + wd + 'px; height:' + ht + 'px; border: none; margin:auto; display:block;">'
	s += '<canvas id="canvasId" style="z-index:1;"></canvas>'
	// s += '<canvas id="saver" style="z-index:1;"></canvas>'

	//s += '<div style="font: 11px Arial; color: #6600cc; position:absolute; bottom:3px; left:1px; text-align:center;">&copy; 2020 MathsIsFun.com  v' + version + '</div>'

	s += wrap({ cls: 'copyrt', pos: 'abs', style: 'left:5px; bottom:3px' }, `&copy; 2026 Rod Pierce  v${version}`)
	s += '</div>'

	docInsert(s)

	my.theme = new Theme()

	my.can = new Can('canvasId', wd, ht, 2)

	my.circleX = 530
	my.circleY = my.ht / 2
	my.circleRad = 100

	my.graphLt = 10
	my.graphWd = 380
	my.graphTp = my.circleY - my.circleRad
	my.graphHt = my.circleRad * 2

	//angle = 0.;

	my.degrees = 0
	my.wait = 0
	//playQ = true;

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

	// const canvas = document.getElementById('canvasId')
	// const save = new Save(canvas, 30)
	// save.start() // start recording
	// setTimeout(save.stop, 10000)

	my.save = new Save(wd * 2, ht * 2, 30)
	// my.save.start(95000, 'sine-buffered3.webm')

	incrAngle()
}

function incrAngle() {
	if (my.wait < 0) {
		my.wait++
	} else {
		//console.log("incrAngle", frame, my.wait);

		//if (!playQ) return;

		my.degrees += 0.74
		if (my.degrees > 360) {
			my.degrees -= 360
		}
		//if (frame == 45) my.wait = -10;
		//if (frame == 90) my.wait = -10;

		my.angle = (my.degrees / 180.0) * Math.PI
	}
	update()

	requestAnimationFrame(incrAngle)
}

function onmousemove(e) {
	//document.getElementById("dbg").innerHTML += "Dbg: (" + e.clientX + "," + e.clientY + ")";

	my.wait = -300 // PAUSE the animation

	let el = my.can.el
	let rect = el.getBoundingClientRect()

	let x0 = e.clientX - rect.left - my.circleX
	let y0 = e.clientY - rect.top - my.circleY

	my.angle = Math.atan2(-y0, x0)
	if (my.angle < 0) my.angle += 2 * Math.PI

	my.degrees = parseInt((my.angle * 180.0) / Math.PI)
	//my.angle = frame / 180. * Math.PI;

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
		document.getElementById('circleBtn').innerHTML = 'Compass'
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

function update() {
	my.save.addFrame(my.can.el)
	my.can.clear()

	anglesCalc()

	if (my.circleQ) {
		drawRing('circle')
	} else {
		drawRing('compass')
	}

	drawAngle()
	drawSine()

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

	let g = my.can.g
	g.lineJoin = 'round'

	// radius
	g.beginPath()
	g.lineWidth = 2
	g.strokeStyle = my.tanClr
	g.moveTo(my.circleX, my.circleY)
	g.lineTo(my.circleX + cX, my.circleY + cY)
	g.stroke()

	// axes
	g.beginPath()
	g.lineWidth = 1
	g.strokeStyle = my.lineClr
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

	// cos
	g.beginPath()
	g.lineWidth = 2
	g.strokeStyle = my.cosClr
	g.moveTo(my.circleX, my.circleY)
	g.lineTo(my.circleX + cX, my.circleY)
	g.stroke()
	g.closePath()

	// sin
	g.beginPath()
	g.lineWidth = 2
	g.strokeStyle = my.sinClr
	g.moveTo(my.circleX + cX, my.circleY)
	g.lineTo(my.circleX + cX, my.circleY + cY)
	g.stroke()
	g.closePath()

	// connect
	g.beginPath()
	g.lineWidth = 1
	g.strokeStyle = '#ffaa77'
	g.moveTo(my.circleX + cX, my.circleY + cY)
	g.lineTo(my.circleX - 140, my.circleY + cY)
	g.arc(my.circleX - 140, my.circleY + cY, 4, 0, Math.PI * 2)
	g.stroke()
	g.closePath()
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
	g.strokeStyle = my.theme == 'dark' ? 'black' : 'white'

	//g.strokeStyle = 'hsla(0,100%,100%,0.5)'
	g.miterLimit = 2
	g.lineJoin = 'circle'
	g.lineWidth = 3
	g.strokeText(lbl, my.circleX + x + dx / 2, my.circleY + y + dy / 2 + txtY)
	g.fillStyle = clr
	g.fillText(lbl, my.circleX + x + dx / 2, my.circleY + y + dy / 2 + txtY)
}

function drawSine() {
	// graph box
	let g = my.can.g
	g.beginPath()
	g.lineWidth = 1
	g.strokeStyle = my.lineClr
	g.rect(my.graphLt, my.graphTp, my.graphWd, my.graphHt)
	g.moveTo(my.graphLt, my.circleY)
	g.lineTo(my.graphLt + my.graphWd, my.circleY)
	g.stroke()
	g.closePath()

	g.fillStyle = my.txtClr
	g.font = '20px Arial'
	g.fillText('+1', my.graphLt + my.graphWd + 2, my.graphTp + 14)
	g.fillText('−1', my.graphLt + my.graphWd + 2, my.graphTp + my.graphHt)

	g.beginPath()
	g.lineWidth = 2
	g.strokeStyle = my.sinClr // '#ff4444'
	for (let i = my.graphLt; i < my.graphLt + my.graphWd; i++) {
		let sine = Math.sin(i / 25 + my.angle + 0.15)
		let yPos = sine * my.circleRad + my.circleY

		g.lineTo(i, yPos)
	}
	g.stroke()
	g.closePath()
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
			g.strokeStyle = '#88aaff'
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

			g.fillStyle = my.txtClr
			g.beginPath()
			g.arc(my.circleX + angX, my.circleY + angY, 3, 0, 2 * Math.PI)
			g.fill()

			angX = Math.cos(angle) * (my.circleRad - 22)
			angY = -Math.sin(angle) * (my.circleRad - 22)
			if (my.degQ) {
				g.fillStyle = my.txtClr
				g.font = '15px Arial'
				g.textAlign = 'center'

				g.fillText(deg.toString() + '°', my.circleX + angX, my.circleY + angY + 5)
			} else {
				let numer = my.angles[i][1]
				let denom = my.angles[i][2]

				if (numer == '1') numer = ''
				if (numer != '0') numer += 'π'
				if (denom == '1') {
					g.fillStyle = my.txtClr
					g.font = '15px Arial'
					g.textAlign = 'center'
					g.fillText(numer, my.circleX + angX, my.circleY + angY)
				} else {
					drawFrac(g, true, numer, denom, my.circleX + angX, my.circleY + angY, 'darkblue')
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

// my.theme = localStorage.getItem('theme')
//   my.theme = 'dark'

// window.addEventListener('storage', themeChg)
// themeChg()

// function themeChg() {
//   // my.theme = localStorage.getItem('theme')
//     my.theme = 'dark'

//   console.log('themeChg to', my.theme)
//   if (my.theme == 'dark') {
//     my.hiClr = 'orange'
//   } else {
//     my.hiClr = 'orange'
//   }
// }

class Theme {
	constructor() {
		this.theme = localStorage.getItem('theme')
		// this.theme = 'dark'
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

class Save {
	constructor(wd, ht, fps = 30) {
		this.wd = wd
		this.ht = ht
		this.fps = fps
		this.frameDuration = 1000 / fps
		this.buffer = [] // {canvas, timestamp} pairs
		this.isRecording = false
		this.startTime = 0
		this.recorder = null
		this.chunks = []

		// Offscreen canvas for fixed-framerate output
		this.offCanvas = document.createElement('canvas')
		this.offCanvas.width = wd
		this.offCanvas.height = ht

		this.offCtx = this.offCanvas.getContext('2d')
		this.lastOutputTime = 0
	}

	addFrame(canvas) {
		// if (!this.isRecording && this.buffer.length>10) return
		if (!this.isRecording) return
		const timestamp = performance.now()
		this.buffer.push({ canvas, timestamp })

		// Auto-clean buffer (remove frames older than 2 seconds before current output)
		if (this.lastOutputTime) {
			// const keepAfter = this.lastOutputTime - 2000
			// while (this.buffer.length && this.buffer[0].timestamp < keepAfter) {
			// 	this.buffer.shift()
			// }
			const keepAfter = this.lastOutputTime - 2000
			let cutIndex = this.buffer.findIndex((f) => f.timestamp >= keepAfter)
			if (cutIndex > 0) this.buffer.splice(0, cutIndex)
		}

		// console.log('this.buffer', this.buffer[this.buffer.length - 1])
		this.logBuffer()
	}

	logBuffer() {
		let age = this.buffer.length ? (performance.now() - this.buffer[0].timestamp).toFixed(0) : 0
		console.log(`Buffer: ${this.buffer.length} frames, oldest ${age}ms ago`)
	}

	start(durationMs = 10000, filename = 'animation.webm') {
		if (this.isRecording) return
		this.isRecording = true
		this.startTime = performance.now()

		const stream = this.offCanvas.captureStream(this.fps)

		// Create silent audio track safely
		let audioCtx, oscillator, dst
		try {
			audioCtx = new AudioContext()
			audioCtx
				.resume()
				.then(() => {
					oscillator = audioCtx.createOscillator()
					dst = audioCtx.createMediaStreamDestination()
					oscillator.connect(dst)
					oscillator.start()
					// stream.addTrack(dst.stream.getAudioTracks()[0])
					console.log('Silent audio track added')
				})
				.catch((err) => console.warn('AudioContext resume failed:', err))
		} catch (err) {
			console.warn('AudioContext not available:', err)
		}

		// let mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : MediaRecorder.isTypeSupported('video/webm;codecs=vp8') ? 'video/webm;codecs=vp8' : MediaRecorder.isTypeSupported('video/webm') ? 'video/webm' : MediaRecorder.isTypeSupported('video/mp4') ? 'video/mp4' : ''
		// if (!mimeType) {
		// 	alert('No supported video format found for MediaRecorder.')
		// 	return
		// }

		let mimeType = 'video/webm;codecs=vp9' // safe for YouTube

		try {
			this.recorder = new MediaRecorder(stream, { mimeType })
		} catch (err) {
			console.error('MediaRecorder creation failed:', err)
			alert('Failed to start recording: ' + err.message)
			return
		}
		this.chunks = []

		this.recorder.ondataavailable = (e) => {
			if (e.data && e.data.size > 0) this.chunks.push(e.data)
		}

		this.recorder.onstop = () => {
			const blob = new Blob(this.chunks, { type: mimeType })
			const url = URL.createObjectURL(blob)
			const a = document.createElement('a')
			a.href = url
			a.download = filename
			a.click()
			console.log('Recording saved as', filename)
		}

		this.recorder.start()
		console.log('Recording started with intelligent buffering')

		// Start output loop
		let frameNum = 0
		const totalFrames = Math.ceil(durationMs / this.frameDuration)
		const outputLoop = () => {
			if (!this.isRecording || frameNum >= totalFrames) {
				this.stop()
				if (audioCtx) audioCtx.close()
				return
			}

			const targetTime = this.startTime + frameNum * this.frameDuration
			this.lastOutputTime = targetTime

			// Pick latest frame <= targetTime
			let frameToDraw = null
			for (let i = this.buffer.length - 1; i >= 0; i--) {
				if (this.buffer[i].timestamp <= targetTime) {
					frameToDraw = this.buffer[i].canvas
					break
				}
			}

			if (!frameToDraw && this.buffer.length > 0) {
				// Use first frame as fallback
				frameToDraw = this.buffer[0].canvas
			}

			if (!frameToDraw) {
				console.warn('No frames available yet for output')
			} else {
				// Draw into offscreen canvas
				this.offCtx.clearRect(0, 0, this.offCanvas.width, this.offCanvas.height)
				this.offCtx.drawImage(frameToDraw, 0, 0)
			}

			frameNum++
			setTimeout(outputLoop, this.frameDuration)
		}
		outputLoop()
		// setTimeout(outputLoop, 1200)
	}

	stop() {
		if (!this.isRecording) return
		this.isRecording = false
		if (this.recorder && this.recorder.state === 'recording') {
			this.recorder.stop()
			console.log('Recording stopped')
		}
	}
}

class Save2 {
	constructor(wd, ht, fps = 30) {
		this.wd = wd
		this.ht = ht
		this.fps = fps
		this.frameDuration = 1000 / fps
		this.buffer = [] // {canvas, timestamp} pairs
		this.isRecording = false
		this.startTime = 0
		this.recorder = null
		this.chunks = []

		// Offscreen canvas for fixed-framerate output
		this.offCanvas = document.createElement('canvas')
		this.offCanvas.width = wd
		this.offCanvas.height = ht

		this.offCtx = this.offCanvas.getContext('2d')
	}

	addFrame(canvas) {
		if (!this.isRecording) return
		const timestamp = performance.now()
		this.buffer.push({ canvas, timestamp })
		console.log('this.buffer', this.buffer)
	}

	start(durationMs = 10000, filename = 'animation.webm') {
		if (this.isRecording) return
		this.isRecording = true
		this.startTime = performance.now()

		const stream = this.offCanvas.captureStream(this.fps)

		let mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : MediaRecorder.isTypeSupported('video/webm;codecs=vp8') ? 'video/webm;codecs=vp8' : MediaRecorder.isTypeSupported('video/webm') ? 'video/webm' : MediaRecorder.isTypeSupported('video/mp4') ? 'video/mp4' : ''

		if (!mimeType) {
			alert('No supported video format found for MediaRecorder.')
			return
		}

		try {
			this.recorder = new MediaRecorder(stream, { mimeType })
		} catch (err) {
			console.error('MediaRecorder creation failed:', err)
			alert('Failed to start recording: ' + err.message)
			return
		}

		this.recorder.ondataavailable = (e) => {
			if (e.data && e.data.size > 0) this.chunks.push(e.data)
		}

		this.recorder.onstop = () => {
			const blob = new Blob(this.chunks, { type: mimeType })
			const url = URL.createObjectURL(blob)
			const a = document.createElement('a')
			a.href = url
			a.download = filename
			a.click()
			console.log('Recording saved as', filename)
		}

		this.recorder.start()
		console.log('Recording started with intelligent buffering')

		// Start output loop
		let frameNum = 0
		const totalFrames = Math.ceil(durationMs / this.frameDuration)
		const outputLoop = () => {
			if (!this.isRecording || frameNum >= totalFrames) {
				this.stop()
				return
			}

			const targetTime = this.startTime + frameNum * this.frameDuration

			// Pick latest frame <= targetTime
			let frameToDraw = null
			for (let i = this.buffer.length - 1; i >= 0; i--) {
				if (this.buffer[i].timestamp <= targetTime) {
					frameToDraw = this.buffer[i].canvas
					break
				}
			}

			if (!frameToDraw && this.buffer.length > 0) {
				// Use first frame as fallback
				frameToDraw = this.buffer[0].canvas
			}

			if (!frameToDraw) {
				console.warn('No frames available yet for output')
			} else {
				// Draw into offscreen canvas
				this.offCtx.clearRect(0, 0, this.offCanvas.width, this.offCanvas.height)
				this.offCtx.drawImage(frameToDraw, 0, 0)
			}

			frameNum++
			setTimeout(outputLoop, this.frameDuration)
		}
		outputLoop()
	}

	stop() {
		if (!this.isRecording) return
		this.isRecording = false
		if (this.recorder && this.recorder.state === 'recording') {
			this.recorder.stop()
			console.log('Recording stopped')
		}
	}
}

init()
