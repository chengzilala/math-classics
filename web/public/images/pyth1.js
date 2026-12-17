// "Pythagoras Demo" by Rod Pierce
// http://localhost/mathsisfun/app.html?folder=geometry&file=pyth1
// https://www.mathsisfun.com/geometry/images/pyth1.js
let my = {}

function init() {
  let version = '0.81'
  //typ = typeof mode !== 'undefined' ? mode : 'longitudinal'

  let w = 300
  let h = 330

  let s = ''
  //s += '<div id="main" style="position:relative; width:' + w + 'px; min-height:' + h + 'px;  margin:auto; display:block; border-radius: 20px; ">'

  s += '<div style="position:relative;">'
  s += '<canvas id="can1" style="position: absolute; left: 0px; top: 0px; border: none;"></canvas>'
  s += '</div>'

  s += '<div style="position:absolute; left:5px; top:5px; ">'
  s += '<button id="go" style="font: 14px Arial; height:30px; vertical-align:middle; z-index: 10;" class="btn" onclick="go()" >Go</button>'

  s += '</div>'

 // let bgClr = '#fff'
 // s += '<div id="bg" style="position:absolute; left:0px; top:0px; width:' + w + 'px; height:' + h + 'px; z-index: -2; ' + 'background: linear-gradient(to bottom, white 0%, ' + bgClr + ' 20%, ' + bgClr + ' 50%, ' + bgClr + ' 80%, #bdd 100%); ' + ' border-radius: 20px; border: 3px solid #bdd;"></div>'

  s += wrap({ cls: 'copyrt', pos: 'abs', style: 'left:5px; bottom:3px' }, `&copy; 2022 Rod Pierce  v${version}`)
  //s += '<div id="copyrt" style="position: absolute; left: 10px; bottom: 0px; font: 10px Arial; color: white; ">&copy; 2017 MathsIsFun.com  v' + this.version + '</div>'
  //s += '</div>'
  
  s = wrap({ cls: 'js', style: 'width:' + w + 'px; height:' + h + 'px;' }, s)
  docInsert(s)

  my.can = new Can('can1', w, h, 3)

  my.frameN = 0
  my.frameTot = 440

  my.x0 = 100
  my.y0 = 200

  my.f = 27
  my.hypAng = Math.atan(3 / 4)

  my.firstRunQ = true

  go()
}

function go() {
  let div = document.getElementById('go')
  div.style.visibility = 'hidden'

  my.r3 = new Rect(my.x0, my.y0 - 3 * my.f, 3, 3, Math.PI / 2, '#af4') //#cdf
  my.r4 = new Rect(my.x0 + 4 * my.f, my.y0, 4, 4, Math.PI / 2, '#90d') //#fec
  my.r5 = new Rect(my.x0 + 4 * my.f, my.y0, 5, 5, my.hypAng + Math.PI, '#e00') //#dfd

  my.frameN = 0

  animate()
}

function animate() {
  //console.log("animate",this.frame);

  doFrame()

  my.frameN = ++my.frameN % my.frameTot
  //console.log("", my.frameN);

  if (my.frameN == 120 && my.firstRunQ) {
    // tricky: stop part way on first run so they see triangle and squares
    my.firstRunQ = false
    my.frameN = my.frameTot - 1
  }

  if (my.frameN == 0) {
    let div = document.getElementById('go')
    div.style.visibility = 'visible'
  } else {
    requestAnimationFrame(animate)
  }
}

function drawRect(x, y, wd, ln, ang, clr) {
  let wx = wd * Math.cos(ang)
  let wy = wd * Math.sin(ang)
  let lx = ln * Math.cos(ang + Math.PI / 2)
  let ly = ln * Math.sin(ang + Math.PI / 2)

  let g = my.can.g
  g.fillStyle = clr
  g.strokeStyle = 'grey'
  g.lineWidth = 1
  g.beginPath()
  g.moveTo(x, y)
  g.lineTo(x + wx, y + wy)
  g.lineTo(x + wx + lx, y + wy + ly)
  g.lineTo(x + lx, y + ly)
  g.closePath()
  g.stroke()
  g.fill()
}

function drawTri(x, y, wd, ht) {
  let g = my.can.g
  g.fillStyle = '#ae0'
  g.strokeStyle = 'black'
  g.lineWidth = 1
  g.beginPath()
  g.moveTo(x, y)
  g.lineTo(x + wd, y)
  g.lineTo(x, y + ht)
  g.closePath()
  g.stroke()
  g.fill()
}

function doFrame() {
  // g.clearRect(0, 0, el.width, el.height)
  my.can.clear()
  let f = my.f

  drawTri(my.x0, my.y0, 4 * f, -3 * f)

  // right angle mark
  let g = my.can.g
  g.strokeStyle = 'grey'
  g.lineWidth = 1
  g.beginPath()
  g.moveTo(my.x0 + 20, my.y0)
  g.lineTo(my.x0 + 20, my.y0 - 20)
  g.lineTo(my.x0, my.y0 - 20)
  g.stroke()

  g.fillStyle = 'grey'
  g.font = '13px Arial'
  g.fillText('Right', my.x0 + 22, my.y0 - 20)
  g.fillText('Angle', my.x0 + 22, my.y0 - 5)

  g.strokeStyle = 'black'

  if (my.frameN > 110) my.r5.drawMe()
  if (my.frameN > 80) my.r4.drawMe()
  if (my.frameN > 50) my.r3.drawMe()

  //g.fill();	//console.log("doFrame", my.frameN);

  if (my.frameN >= 160 && my.frameN < 160 + 60) {
    my.r4.ang += my.hypAng / 60
    my.r4.x += (5 / 60) * my.f * Math.sin(my.hypAng)
    my.r4.y -= (5 / 60) * my.f * Math.cos(my.hypAng)
  }

  if (my.frameN >= 230 && my.frameN < 230 + 60) {
    my.r4.wd += 1 / 60
    my.r4.ht = 16 / my.r4.wd
  }

  if (my.frameN >= 300 && my.frameN < 300 + 60) {
    my.r3.ang -= (Math.PI / 2 - my.hypAng) / 60
    my.r3.x += (5 / 60) * my.f * Math.sin(my.hypAng)
    my.r3.y -= (5 / 60) * my.f * Math.cos(my.hypAng)
  }

  if (my.frameN >= 370 && my.frameN < 370 + 60) {
    my.r3.ht += 2 / 60
    my.r3.wd = 9 / my.r3.ht
  }
}

function Rect(x0, y0, wd, ht, ang, clr) {
  this.x = x0
  this.y = y0
  this.wd = wd
  this.ht = ht
  this.ang = ang
  this.clr = clr
}
Rect.prototype.drawMe = function () {
  drawRect(this.x, this.y, this.wd * my.f, this.ht * my.f, this.ang, this.clr)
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
    this.wd = wd
    this.ht = ht
    this.ratio = ratio

    let el = document.getElementById(id)
    //el.style.border = "1px solid black";

    el.width = wd * ratio
    el.style.width = wd + 'px'
    el.height = ht * ratio
    el.style.height = ht + 'px'
    this.g = el.getContext('2d')
    this.g.setTransform(ratio, 0, 0, ratio, 0, 0)
    this.el = el

    return this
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
      div: () => '<div',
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
