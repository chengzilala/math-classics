// "Protractor Ruler" by Rod Pierce
// http://localhost/mathsisfun/app.html?folder=geometry&file=perimeter-ruler
// https://www.mathsisfun.com/geometry/images/perimeter-ruler.js
let my = {}

function init() {
  let version = '0.891'

  let w = 510
  let h = 360

  my.wd = w
  my.ht = h

  my.shapes = []
  my.shapes.push({ id: 0, x: 100, y: 150, wd: 393, ht: 47, div: null, rot: 0, shadQ: false })

  my.userVals = [
    ['angA', 'Perimeter:', 50],
    ['angB', '+', 50],
    ['angC', '+', 50],
    ['tot', '=', 50],
  ]
  let userStr = ''
  for (let i = 0; i < my.userVals.length; i++) {
    let v = my.userVals[i]
    userStr += wrap({ id: 'user' + i, tag: 'inp', lbl: v[1], style: 'width:60px;', fn: 'go()' }, '')
  }
  console.log('userStr', userStr)

  my.imgHome = (document.domain == 'localhost' ? '/mathsisfun' : '') + '/geometry/images/'

  let s = wrap(
    { cls: 'js', style: 'width:' + w + 'px; height:' + h + 'px; background-color: rgba(0,255,255,0.6)' },
    //  let s = ''
    //  s += '<div style="position:relative; width:' + w + 'px; height:' + h + 'px; border: none;  margin:auto; display:block;border: 1px solid blue; ">'

    '<canvas id="canvasId" style="z-index:2;"></canvas>',

    '<img id="shape0" src="' + my.imgHome + 'ruler-cm.svg" style="position:absolute; width:387px; height:45px; transform-origin: 15px 3px; pointer-events: none;">',

    '<div style="position: absolute; top: 2px; left: 3px; width:100%; margin: 0 0 10px 0; text-align: center; z-index:3;">',
    userStr,
    '</div>',

    '<div id="info" style="position:absolute; left:10%; top:39px; width:80%; font: bold 21px Arial; color: gold; border-radius: 10px; text-align: center; pointer-events: none;"></div>',
    '<div id="using" style="position:absolute; left:3px; bottom:3px; font: 17px Arial; color: blue; border-radius: 10px; text-align: center; pointer-events: none;">Drag the ruler<br>Rotate using arrow keys or buttons</div>',

    // '<button id="restart" onclick="gameNew()" style="position: absolute; right: 3px; bottom: 25px; width:120px; z-index:4;" class="btn hi" >Try Another!</button>',
    wrap({ pos: 'abs', style: 'right:3px; bottom:14px' }, wrap({ tag: 'btn', style: ' font-size:26px;', fn: 'shapeRot(-1)' }, '&olarr;'), wrap({ tag: 'btn', style: ' font-size:26px;', fn: 'shapeRot(1)' }, '&orarr;'), wrap({ tag: 'btn', fn: 'gameNew()' }, 'Try Another!')),

    wrap({ cls: 'copyrt', pos: 'abs', style: 'right:105px; bottom:3px; color:grey;' }, `&copy; 2022 Rod Pierce  v${version}`)
  )

  docInsert(s)

  my.can = new Can('canvasId', w, h, 2)

  my.shapes[0].div = document.getElementById('shape0')

  my.tri = new Triangle()
  my.tri.setAllKnown(false)
  my.tri.setLabels('A', 'B', 'C', 'a', 'b', 'c')

  my.doneQ = false
  gameNew()
  go()

  my.drag = { onQ: false, n: -1, holdX: 0, holdY: 0, drags: [] }
  my.moose = new Mouse(document.getElementById('canvasId'))

  document.addEventListener('keydown', onKeyPress)
}

function go() {
  let lens = [] // lengths to match
  for (let i = 0; i < my.pts.length; i++) {
    lens.push(my.pts[i].len)
  }

  console.log('go', lens)

  let userPerim = 0
  // let angs = my.tri.getAngles()
  let yesN = 0
  for (let i = 0; i < my.pts.length; i++) {
    // get user value
    let userVal = Number(document.getElementById('user' + i).value)
    userPerim += userVal
    //		console.log("test", i, user, userPerim);

    // test against every remaining length
    for (let j = 0; j < lens.length; j++) {
      if (Math.abs(userVal - lens[j]) < 1.1) {
        yesN += 1
        lens.splice(j, 1)
        //				console.log("lens", lens);
        break
      }
    }
    //console.log("go", yesN);
  }

  document.getElementById('user3').value = userPerim

  let s = ''
  if (yesN < 3) {
    my.doneQ = false
    switch (yesN) {
      case 0:
        s = 'Use the ruler to find the perimeter'
        break
      case 1:
        s = 'You have 1 side correct.'
        break
      case 2:
      case 3:
        s = 'You have ' + yesN + ' sides correct.'
    }
  } else {
    my.doneQ = true
    s = 'Well Done! The Perimeter is ' + userPerim
  }
  shapesDraw()

  document.getElementById('info').innerHTML = s
}

function gameNew() {
  my.doneQ = false

  var ptN = getRandomInt(this.ptNMin, this.ptNMax)
  this.ptNMax = 4

  ptN = 3

  let okQ
  do {
    okQ = true

    my.pts = []
    var ang = 0
    for (var i = 0; i < ptN; i++) {
      ang += (2 * Math.PI) / ptN + getRandom(-2 / ptN, 2 / ptN)
      //var len = getRandom(50, 200);
      var xn = getRandom(my.wd / 5, my.wd / 2 - 20) * Math.cos(ang)
      var yn = getRandom((my.ht - 40) / 5, (my.ht - 40) / 2 - 20) * Math.sin(ang)
      var pt = new Pt(my.wd / 2 + xn, 40 + (my.ht - 40) / 2 + yn)
      //console.log("pt", ang, xn, yn, pt);
      my.pts.push(pt)
    }

    var perim = 0
    for (i = 0; i < my.pts.length; i++) {
      let pt = my.pts[i]
      var nxt = loop(i, 0, my.pts.length - 1, 1)
      var dx = my.pts[nxt].x - my.pts[i].x
      var dy = my.pts[nxt].y - my.pts[i].y
      var len = Math.sqrt(dx * dx + dy * dy)
      pt.len = len / 12.2
      perim += pt.len
      //			console.log("perim", i, nxt, dx, dy, pt.len, perim);
      if (len < 20) okQ = false
      if (len > 350) okQ = false
    }
    //		console.log("okQ", okQ);
  } while (!okQ)

  //console.log("perim", perim);

  //document.getElementById('user').innerHTML = getUserHTML(pts.length);

  //document.getElementById('perim').style.backgroundColor = '#bdf';

  shapesDraw()
  go()
}

function shapeRot(dirn) {
  let incr = 2
  my.shapes[0].rot += incr * dirn
  shapesDraw()
}

function onKeyPress(ev) {
  let keyCode = ev.keyCode
  // console.log('onKeyPress', ev.code)

  let incr = 1

  if (keyCode == 37) {
    // left
    my.shapes[0].rot -= incr
    shapesDraw()
    ev.preventDefault()
  }

  if (keyCode == 39) {
    // right
    my.shapes[0].rot += incr
    shapesDraw()
    ev.preventDefault()
  }
  if (keyCode == 38) {
    // up
    my.shapes[0].rot -= incr * 8
    shapesDraw()
    ev.preventDefault()
  }

  if (keyCode == 40) {
    // down
    my.shapes[0].rot += incr * 8
    shapesDraw()
    ev.preventDefault()
  }
  //console.log("onKeyPress end",currZVal,currX);
}

// function hitTest( shape, mx, my ) {
// //console.log("hitTest",shape, mx, my);
// 	//a "hit" will be registered if the distance away from the center is less than the radius of the circular object
// 	if (mx < shape.x) return false;
// 	if (my < shape.y) return false;

// 	if (mx > (shape.x + shape.wd)) return false;
// 	if (my > (shape.y + shape.ht)) return false;

// 	return true;

// }
// function makeShapes() {
//   shapes = []

//   for (let i = 0; i < shapeNum; i++) {
//     let tempShape = { x: 310, y: 100, wd: 262, ht: 262, rot: 0, shadowQ: false } // ht: 153
//     shapes.push(tempShape)
//   }
// }

function shapesDraw() {
  let g = my.can.g
  my.can.clear()

  g.beginPath()
  g.lineWidth = 2
  g.fillStyle = 'rgba(255, 255, 220, 1)'
  g.strokeStyle = 'rgba(96, 126, 204, 1)'
  for (let i = 0; i < 3; i++) {
    let pt = my.pts[i]
    //		console.log("",i,pt);
    if (i == 0) {
      g.moveTo(pt.x, pt.y)
    } else {
      g.lineTo(pt.x, pt.y)
    }
  }
  g.closePath()

  g.fill()
  g.stroke()

  g.beginPath()
  g.font = 'bold 18px Arial'
  for (let i = 0; i < 3; i++) {
    let pt = my.pts[i]
    //		console.log("",i,pt);
    g.fillStyle = 'black'
    g.fillText(String.fromCharCode(65 + i), pt.x - 5, pt.y - 5)
    g.fill()
  }

  for (let i = 0; i < my.shapes.length; i++) {
    let div = document.getElementById('shape' + i)
    //div.style.width = pts[i].wd + 'px';
    div.style.left = my.shapes[i].x + 'px'
    div.style.top = my.shapes[i].y + 'px'

    //let div = document.getElementById('ruler');
    div.style.transform = 'rotate(' + my.shapes[i].rot + 'deg)'
    //console.log("div",div.style);
  }

  my.tri.updateMe()
  //console.log("my.doneQ", my.doneQ);
  if (my.doneQ) my.tri.drawAngles(g)
}

/*************************************************/

class Triangle {
  constructor() {
    let numPts = 3

    this.sides = [3, 4, 5]
    this.sideLabels = []
    //let sideSprite = new Sprite;
    // let sideTextArray = []
    // let angles = [];
    this.angleLabels = []

    //let angleSprite:Sprite = new Sprite;
    // let angleTextArray = []
    //let genSprite = new Sprite;
    let defaultAngleLabels = ['A', 'B', 'C']
    let defaultSideLabels = ['c', 'a', 'b']

    // let this.isAngleKnownQ = [false, false, false]
    // let this.isSideKnownQ = [false, false, false]
    // let dec = 1 // decimal places
    // let fillQ = true
    this.scaleFactor = 1

    //let extraBox = new TextBox("", 16, 100, 1, "", 0, 0, true);
    //	addChild(angleSprite);
    //	addChild(sideSprite);
    //	addChild(genSprite);
    this.pts = new Array(numPts)
    for (let k = 0; k < numPts; k++) {
      this.pts[k] = new Pt(0, 0)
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

    this.sideLabels = defaultSideLabels
    this.angleLabels = defaultAngleLabels

    //extraBox.visible = false;
    //addChild(extraBox);
    this.types = {
      AAS: [
        ['A', 'B', 'a'],
        ['A', 'B', 'b'],
        ['A', 'C', 'a'],
        ['A', 'C', 'c'],
        ['B', 'C', 'b'],
        ['B', 'C', 'c'],
      ],
      ASA: [
        ['A', 'c', 'B'],
        ['A', 'b', 'C'],
        ['B', 'a', 'C'],
      ],
      SAS: [
        ['a', 'C', 'b'],
        ['a', 'B', 'c'],
        ['b', 'A', 'c'],
      ],
      SSA: [
        ['a', 'b', 'A'],
        ['a', 'b', 'B'],
        ['a', 'c', 'A'],
        ['a', 'c', 'C'],
        ['b', 'c', 'B'],
        ['b', 'c', 'C'],
      ],
      SSS: [['a', 'b', 'c']],
    }
  }
  getAngles() {
    return [this.pts[0].getAngle(), this.pts[1].getAngle(), this.pts[2].getAngle()]
  }
  getNo(varName) {
    switch (varName) {
      case 'A':
        return 0
        break
      case 'B':
        return 1
        break
      case 'C':
        return 2
        break
      case 'a':
        return 1
        break
      case 'b':
        return 2
        break
      case 'c':
        return 0
        break
    }
    return -1
  }
  getVal(varName) {
    switch (varName) {
      case 'A':
      case 'B':
      case 'C':
        return this.pts[this.getNo(varName)].getAngle()
        break
      case 'a':
      case 'b':
      case 'c':
        return this.sides[this.getNo(varName)]
        break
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
   return this.pts[getNo(varName)].getAngle();
   break;
   case "a":
   case "b":
   case "c":
   return this.sides[getNo(varName)];
   break;
   default:
   }
   return "";
   }
   */
  setLabels(angleA, angleB, angleC, sidea, sideb, sidec) {
    this.setLabel('A', angleA)
    this.setLabel('B', angleB)
    this.setLabel('C', angleC)
    this.setLabel('a', sidea)
    this.setLabel('b', sideb)
    this.setLabel('c', sidec)
  }
  setLabel(varName, labelStr) {
    let lblNo = this.getNo(varName)
    if (lblNo < 0) return
    if (labelStr == null) return
    switch (varName) {
      case 'A':
      case 'B':
      case 'C':
        this.angleLabels[lblNo] = labelStr
        break
      case 'a':
      case 'b':
      case 'c':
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
        if (this.isKnown(varName)) {
          return this.userAngle(this.pts[this.getNo(varName)].getAngle()).toString() + 'º'
        } else {
          return this.angleLabels[this.getNo(varName)]
        }
        break
      case 'a':
      case 'b':
      case 'c':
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
   return (userAngle(this.pts[getNo(varName)].getAngle()));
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
    this.pts[ptNo].setxy(ix, iy)
    //updateMe();
  }
  /*
   function setPts(this.pts) {
   this.this.pts = this.pts;
   updateMe();
   }
   */
  updateMe() {
    setAngles(this.pts)
    //for (let i = 0; i < 3; i++){
    //}
    this.sides = getSides(this.pts)
  }
  /*
   function getPts() {
   return this.pts;
   }
  
   function getPt(i):Pt {
   return this.pts[i];
   }
   */
  setAllKnown(knownQ) {
    this.isAngleKnownQ = [knownQ, knownQ, knownQ]
    this.isSideKnownQ = [knownQ, knownQ, knownQ]
  }
  setKnown(varName, knownQ) {
    switch (varName) {
      case 'A':
      case 'B':
      case 'C':
        this.isAngleKnownQ[this.getNo(varName)] = knownQ
        break
      case 'a':
      case 'b':
      case 'c':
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
        return this.isAngleKnownQ[this.getNo(varName)]
        break
      case 'a':
      case 'b':
      case 'c':
        return this.isSideKnownQ[this.getNo(varName)]
        break
      default:
    }
    return false
  }
  /**/
  userSide(i) {
    return Math.round(this.sides[i] * this.scaleFactor)
  }
  userAngle(x) {
    return Math.round((x * 180) / Math.PI)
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
       g.moveTo(this.pts[0].x, this.pts[0].y);
       g.lineTo(this.pts[1].x, this.pts[1].y);
       g.lineTo(this.pts[2].x, this.pts[2].y);
       g.lineTo(this.pts[0].x, this.pts[0].y);
       if (fillQ)
       g.endFill();
       */
    // find centroid
    let ptC = new Pt()
    ptC.setAvg(this.pts)

    let ptM = new Pt()
    for (let i = 0; i < 3; i++) {
      //if (this.isSideKnownQ[i]){
      //	sideTextArray[i].text = "" + userSide(i);
      //} else {
      //	sideTextArray[i].text = this.sideLabels[i];
      //}
      ptM.setAvg([this.pts[i], this.pts[loop(i, 0, 2, 1)]]) // midpoint of line
      ptM.interpolate(ptM, ptC, 1.4) // extend outward from centroid

      let side = Math.round(this.getVal(String.fromCharCode(97 + loop(i + 1, 0, 2, 1))))
      g.fillText(side.toString(), ptM.x - 10, ptM.y + 5, 100)
    }
  }
  drawAngles(g) {
    // draw angles and angle text
    console.log('drawAngles')
    let angSum = 0
    let angDescr = ''
    let angs = []
    for (let i = 0; i < 3; i++) {
      //let angDeg = Math.round(this.pts[i].getAngle() * 180 / Math.PI);
      let d = 30
      let ang = this.userAngle(this.pts[i].getAngle())
      //console.log("drawAngles",i,ang);
      if (i < 2) {
        angSum += ang
      } else {
        ang = 180 - angSum
        //console.log("set to ",ang);
      }
      angs[i] = ang
      angDescr += ang + '° + '

      if (ang == 90) {
        // draw a tilted square
        //HiGraphics.lineStyle(2, 0x888888);
        g.drawBox(this.pts[i].x, this.pts[i].y, 25, this.pts[i].angleOut - Math.PI / 2)
      } else {
        if (ang > 90) {
          //HiGraphics.lineStyle(2, 0xff0000);
          d = 30 - (ang - 90) / 6 // slightly smaller diameter looks better on large angles
        } else {
          //HiGraphics.lineStyle(2, 0x4444FF);
        }

        //g.beginFill(0xffffee);
        g.fillStyle = 'rgba(0, 0, 255, 0.3)'
        g.beginPath()
        g.moveTo(this.pts[i].x, this.pts[i].y)
        g.arc(this.pts[i].x, this.pts[i].y, d, this.pts[i].angleIn, this.pts[i].angleOut, false)
        g.closePath()
        g.fill()
        //HiGraphics.drawSector(g, this.pts[i].x, this.pts[i].y, d, -this.pts[i].angleOut, -this.pts[i].angleIn);
        //HiGraphics.drawArc(g, this.pts[i][0], this.pts[i][1], d, -angles[i][1], -angles[i][0]);
        //g.endFill();
      }
      /*
           if (this.isAngleKnownQ[i]){
           angleTextArray[i].text = userAngle(this.pts[i].getAngle()) + "°";
           } else {
           angleTextArray[i].text = this.angleLabels[i];
           }
           */
      //this.pts[i].drawMe(g);
      let aMid = (this.pts[i].angleIn + this.pts[i].angleOut) / 2

      let txtPt = new Pt(0, 0)
      txtPt.x = this.pts[i].x + (d + 15) * Math.cos(aMid) - 0
      txtPt.y = this.pts[i].y + (d + 15) * Math.sin(aMid) - 0
      //txtPt.drawMe(g)
      g.fillStyle = 'rgba(0, 0, 255, 1)'
      g.fillText(ang + '°', txtPt.x - 10, txtPt.y + 5, 100)
      //angleTextArray[i].x = this.pts[i].x + (d + 15) * Math.cos(aMid) - 25;
      //angleTextArray[i].y = this.pts[i].y + (d + 15) * Math.sin(aMid) - 10;
    }
    //console.log("drawAngles",angs);
    return angs
  }
  setDec(decimals) {
    this.dec = decimals
  }
  /*
   Triangle.prototype.getAngleDeg(i) {
   return round(this.pts[i].getAngle() * 180. / Math.PI, dec);
   }
   */
  getLength(n) {
    let pt1 = this.pts[n]
    let pt2 = this.pts[loop(n, 0, 2, 1)]
    //return Maths.dist(pt2.x - pt1.x, pt2.y - pt1.y) * this.scaleFactor;
    let dx = pt2.x - pt1.x
    let dy = pt2.y - pt1.y
    return Math.sqrt(dx * dx + dy * dy) * this.scaleFactor
  }
  getPerimeter() {
    return this.getLength(0) + this.getLength(1) + this.getLength(2)
  }
  getHeronArea() {
    // A = sqrt( p(p-a)(p-b)(p-c) )
    // p = half perimeter
    let p = this.getPerimeter() / 2

    let heron = p
    for (let i = 0; i < 3; i++) {
      heron *= p - this.getLength(i)
    }
    return Math.sqrt(heron)
  }
}

class Pt {
  constructor(ix, iy) {
    this.x = ix
    this.y = iy

    this.prevx
    this.prevy

    //let a
    this.prevQ = false
    //let validPtQ
    // assume that point has lines in and out
    this.angleIn = 0
    this.angleOut = 0

    this.len = 0
  }
  setxy(ix, iy) {
    //setPrevPt();
    this.x = ix
    this.y = iy
    this.validPtQ = true
  }
  setPrevPt() {
    if (this.validPtQ) {
      this.prevx = this.x
      this.prevy = this.y
      this.prevQ = true
    }
  }
  getAngle() {
    return this.angleOut - this.angleIn
  }
  drawMe(g) {
    //setPrevPt();
    g.fillStyle = 'rgba(0, 0, 255, 0.3)'
    g.beginPath()
    g.arc(this.x, this.y, 20, 0, 2 * Math.PI, false)
    g.closePath()
    g.fill()
  }
  interpolate(pt1, pt2, f) {
    this.setPrevPt()

    //let p:Point = Point.interpolate(pt1, pt2, f);
    this.x = pt1.x * f + pt2.x * (1 - f)
    this.y = pt1.y * f + pt2.y * (1 - f)
    this.validPtQ = true
  }
  translateMe(pt, addQ) {
    addQ = typeof addQ !== 'undefined' ? addQ : true
    //console.log("translateMe", this, pt);
    if (addQ) {
      this.x += pt.x
      this.y += pt.y
    } else {
      this.x -= pt.x
      this.y -= pt.y
    }
    //console.log("translateMe", this);
  }
  translate(pt, addQ) {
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
  multiply(fact) {
    return new Pt(this.x * fact, this.y * fact)
  }
  multiplyMe(fact) {
    this.x *= fact
    this.y *= fact
  }
  rotate(angle) {
    // rotate about (0,0)
    let cosa = Math.cos(angle)
    let sina = Math.sin(angle)
    let xPos = this.x * cosa + this.y * sina
    let yPos = -this.x * sina + this.y * cosa
    return new Pt(xPos, yPos)
  }
  rotateMe(angle) {
    let t = new Pt(this.x, this.y).rotate(angle)
    this.x = t.x
    this.y = t.y
  }
}

function setAngles(pts) {
  let CW = getClockwise(pts)

  let numPoints = pts.length

  // let angles = []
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
    //console.log("setAngles: (" + pts[i].angleIn + "," + pts[i].angleOut + ")");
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
  // let was = currNo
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

class Line {
  constructor(pt1, pt2) {
    this.a = pt1
    this.b = pt2
  }
  getLength() {
    let dx = this.b.x - this.a.x
    let dy = this.b.y - this.a.y
    return Math.sqrt(dx * dx + dy * dy) * this.scaleFactor
  }
  getIntersection(ln, asSegmentsQ) {
    let A = this.a
    let B = this.b
    let E = ln.a
    let F = ln.b

    let a1 = B.y - A.y
    let b1 = A.x - B.x
    let c1 = B.x * A.y - A.x * B.y
    let a2 = F.y - E.y
    let b2 = E.x - F.x
    let c2 = F.x * E.y - E.x * F.y

    let denom = a1 * b2 - a2 * b1
    if (denom == 0) {
      return null
    }

    let ip = new Pt()
    ip.x = (b1 * c2 - b2 * c1) / denom
    ip.y = (a2 * c1 - a1 * c2) / denom

    //---------------------------------------------------
    //Do checks to see if intersection to endpoints
    //distance is longer than actual Segments.
    //Return null if it is with any.
    //---------------------------------------------------
    if (asSegmentsQ) {
      if (Math.pow(ip.x - B.x, 2) + Math.pow(ip.y - B.y, 2) > Math.pow(A.x - B.x, 2) + Math.pow(A.y - B.y, 2)) {
        return null
      }
      if (Math.pow(ip.x - A.x, 2) + Math.pow(ip.y - A.y, 2) > Math.pow(A.x - B.x, 2) + Math.pow(A.y - B.y, 2)) {
        return null
      }

      if (Math.pow(ip.x - F.x, 2) + Math.pow(ip.y - F.y, 2) > Math.pow(E.x - F.x, 2) + Math.pow(E.y - F.y, 2)) {
        return null
      }
      if (Math.pow(ip.x - E.x, 2) + Math.pow(ip.y - E.y, 2) > Math.pow(E.x - F.x, 2) + Math.pow(E.y - F.y, 2)) {
        return null
      }
    }
    return ip
  }
  getMidPt() {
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
   */
  rotateMidMe(angle) {
    // mid point
    let midPt = this.getMidPt()
    //trace("midPt=" + midPt.toString());
    //trace("b=" + pt1.toString());
    this.a.translateMe(midPt, false)
    this.b.translateMe(midPt, false)
    //trace("s=" + pt1.toString());
    this.a.rotateMe(angle)
    this.b.rotateMe(angle)
    //trace("r=" + pt1.toString());
    this.a.translateMe(midPt)
    this.b.translateMe(midPt)
    //trace("a=" + pt1.toString());
  }
  rotatePtMe(pt, angle) {
    //console.log("rotatePtMe",this.a,pt);
    this.a.x -= pt.x
    this.a.y -= pt.y
    this.b.x -= pt.x
    this.b.y -= pt.y
    //console.log("rotatePtMe",this.a,pt);
    //this.a.translateMe(pt, false);
    //this.b.translateMe(pt, false);
    //
    this.a.rotateMe(angle)
    this.b.rotateMe(angle)
    //
    this.a.x += pt.x
    this.a.y += pt.y
    this.b.x += pt.x
    this.b.y += pt.y
    //console.log("rotatePtMe",this.a,pt);
    //this.a.translateMe(pt);
    //this.b.translateMe(pt);
  }
  getClosestPoint(toPt, inSegmentQ) {
    // find the closest point on the line (nearest to "toPt")
    let AP = toPt.translate(this.a, false)
    let AB = this.b.translate(this.a, false)
    let ab2 = AB.x * AB.x + AB.y * AB.y
    let ap_ab = AP.x * AB.x + AP.y * AB.y
    let t = ap_ab / ab2
    if (inSegmentQ) {
      t = constrain(0, t, 1)
    }
    return this.a.translate(AB.multiply(t))
  }
  setLen(newLen, fromMidQ) {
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
  getAngle() {
    return Math.atan2(this.b.y - this.a.y, this.b.x - this.a.x)
  }
  clone() {
    let ln = new Line(new Pt(0, 0), new Pt(0, 0))
    ln.a.x = this.a.x
    ln.a.y = this.a.y
    ln.b.x = this.b.x
    ln.b.y = this.b.y

    return ln
  }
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

function getRandom(min, max) {
  // inclusive min, exclusive max
  return Math.random() * (max - min) + min
}
function getRandomInt(min, max) {
  // inclusive min and max
  return Math.floor(Math.random() * (max - min + 1)) + min
}

class Mouse {
  constructor(el) {
    console.log('new moose')
    el.addEventListener('touchstart', this.onTouchStart.bind(this), false)
    el.addEventListener('touchmove', this.onTouchMove.bind(this), false)
    window.addEventListener('touchend', this.onTouchEnd.bind(this), false)
    el.addEventListener('mousedown', this.onMouseDown.bind(this), false)
    el.addEventListener('mousemove', this.onMouseMove.bind(this), false)
    window.addEventListener('mouseup', this.onMouseUp.bind(this), false)
    this.el = el
    this.ratio = 1
  }
  onTouchStart(ev) {
    console.log('onTouchStart', this)
    let touch = ev.targetTouches[0]
    ev.clientX = touch.clientX
    ev.clientY = touch.clientY
    ev.touchQ = true
    this.onMouseDown(ev)
  }
  onTouchMove(ev) {
    let touch = ev.targetTouches[0]
    ev.clientX = touch.clientX
    ev.clientY = touch.clientY
    ev.touchQ = true
    this.onMouseMove(ev)
  }
  onTouchEnd(ev) {
    my.moose.onMouseUp(ev)
  }
  onMouseDown(ev) {
    document.getElementById('user0').focus() // KLUDGE use mousedown for signal to focus on this app for key-click purposes
    let mouse = this.mousePos(ev)
    console.log('moose doon', mouse.x, mouse.y, my.shapes)

    my.drag.onQ = false
    my.drag.n = this.hitFind(my.shapes, mouse)

    if (my.drag.n >= 0) {
      console.log('drrragin!', my.drag.n)
      let pt = my.shapes[my.drag.n]
      my.drag.holdX = mouse.x - pt.x
      my.drag.holdY = mouse.y - pt.y

      //dragsAdd(pt)
      my.shapes[my.drag.n].shadQ = true
      my.drag.onQ = true
    }
    ev.preventDefault()
  }
  onMouseMove(ev) {
    let mouse = this.mousePos(ev)

    if (my.drag.onQ) {
      let shape = my.shapes[my.drag.n]
      let pt = { x: mouse.x - my.drag.holdX, y: mouse.y - my.drag.holdY }

      //clamp x and y positions to prevent object from dragging outside of canvas
      //pt.x = Math.max(-my.wd/2, Math.min(pt.x, my.wd - shape.wd+my.wd/2))
      //pt.y = Math.max(-50, Math.min(pt.y, my.ht - shape.ht+50))

      shape.x = pt.x
      shape.y = pt.y
      shape.div.style.left = pt.x + 'px'
      shape.div.style.top = pt.y + 'px'
      // shape.shadQ = true
      //           if (shape.shadQ) {
      shape.div.style.filter = 'drop-shadow(3px 3px 3px #229)'
      // } else {
      // shape.div.style.filter = 'none'
      // }

      //shapesCheck()
    } else {
      if (this.hitFind(my.shapes, mouse) >= 0) {
        document.body.style.cursor = 'pointer'
      } else {
        document.body.style.cursor = 'default'
      }
    }
  }
  onMouseUp() {
    if (my.drag.onQ) {
      my.shapes[my.drag.n].div.style.filter = 'none'
      my.drag.onQ = false
    }
    document.body.style.cursor = 'default'
  }
  mousePos(ev) {
    let bRect = this.el.getBoundingClientRect()
    return {
      x: (ev.clientX - bRect.left) * (bRect.width / this.ratio / bRect.width),
      y: (ev.clientY - bRect.top) * (bRect.height / this.ratio / bRect.height),
    }
  }
  hitFind(pts, mouse) {
    for (let i = 0; i < my.shapes.length; i++) {
      if (this.hitTest(my.shapes[i], mouse)) {
        return i
      }
    }
    return -1
  }
  hitTest(shape, mouse) {
    if (mouse.x < shape.x) return false
    if (mouse.y < shape.y) return false

    if (mouse.x > shape.x + shape.wd) return false
    if (mouse.y > shape.y + shape.ht) return false

    return true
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
      inp: () => {
        if (cls.length == 0) cls = 'input'
        let s = ''
        s += lbl.length > 0 ? '<label class="label">' + lbl + ' ' : ''
        s += '<input value="' + txt + '"'
        s += fn.length > 0 ? '  oninput="' + fn + '" onchange="' + fn + '"' : ''
        return s
      },
      rad: () => {
        if (cls.length == 0) cls = 'radio'
        return '<form' + (fn.length > 0) ? (s += ' onclick="' + fn + '"') : ''
      },
      sel: () => {
        if (cls.length == 0) cls = 'select'
        return '<select onchange="' + fn + '"' + (lbl.length > 0) ? '<label class="label">' + lbl + ' ' : ''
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
      inp: () => ('>' + (lbl.length > 0) ? '</label>' : ''),
      rad: () => {
        let s = ''
        s += '>\n'
        for (let i = 0; i < opts.length; i++) {
          let chk = ''
          if (i == 0) chk = 'checked'
          s += '<input type="radio" id="r' + i + '" name="typ" style="cursor:pointer;" value="' + opts[i][0] + '" ' + chk + ' />\n'
          s += '<label for="r' + i + '" style="cursor:pointer;">' + opts[i][1] + '</label><br/>\n'
        }
        s += '</form>'
        return s
      },
      sel: () => {
        let s = ''
        s += '>\n'
        for (let i = 0; i < opts.length; i++) {
          let opt = opts[i]
          let idStr = id + i
          let chkStr = i == 99 ? ' checked ' : ''
          s += '<option id="' + idStr + '" value="' + opt.name + '"' + chkStr + '>' + opt.descr + '</option>\n'
        }
        s += '</select>'
        if (lbl.length > 0) s += '</label>'
        return s
      },
      sld: () => '>',
    }[tag]() || ''

  s += '\n'

  //console.log('wrap', s)

  return s
}
init()
