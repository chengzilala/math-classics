// "Percentage Change" by Rod Pierce
// http://localhost/mathsisfun/app.html?folder=numbers&file=percent-chg
// https://www.mathsisfun.com/numbers/images/percent-chg.js
let my = {}

function init() {
	let version = '0.83'
	let w = 360
	// let h = 64

  my.digN = 5

	let s = ''
	s += '<div style="position:relative; width:' + w + 'px;   margin:auto; display:block;">'

	s += '<div style=" font: 16px arial; font-weight: bold; text-align:center;">'

	s += 'Percent Rise: '
	s += wrap({ id: 'rise', tag: 'inp', style: 'width:120px; margin:2px;', fn: 'riseToFall()' })
	// s += '<input id="val" style="font-size: 20px;  line-height: 26px;  text-align:center;" />'
	s += '<br>'
	s += '&nbsp;Percent Fall: '
	s += wrap({ id: 'fall', tag: 'inp', style: 'width:120px; margin:2px;', fn: 'fallToRise()' })
	// s += '<input id="val" style="font-size: 20px; width:100px; line-height: 26px;  text-align:center;" />'
	s += '<br>'
	s += '<br>'
  
	// s += wrap({ tag: 'btn',  style: 'left:6px; bottom:3px', fn:'get()' }, 'Convert'),
  
	s += '</div>'
	s += '(to '+my.digN+' significant digits)'
	s += wrap({ cls: 'copyrt' }, `&copy; 2022 Rod Pierce  v${version}`)


	s += '</div>'

	docInsert(s)
}

function riseToFall() {
	let val = document.getElementById('rise').value
	console.log('riseToFall', val, parseFloat(val))
  val = parseFloat(val)
	document.getElementById('fall').value = fmtN(val / (1 + val / 100), my.digN) + '%'
}

function fallToRise() {
	let val = document.getElementById('fall').value
	console.log('fallToRise', val)
  val = parseFloat(val)
	document.getElementById('rise').value = fmtN(val / (1 - val / 100), my.digN) + '%'
}

function fmt(num, digits) {
	if (num == Number.POSITIVE_INFINITY) return 'undefined'
	if (num == Number.NEGATIVE_INFINITY) return 'undefined'
	num = Number(num.toPrecision(digits))
	if (Math.abs(num) < 1e-15) num = 0
	return num
}

function fmtN(num, n) {
	if (num == Number.POSITIVE_INFINITY) return 'undefined'
	if (num == Number.NEGATIVE_INFINITY) return 'undefined'

  // Convert the num to a string to identify the length
  let numAsString = num.toString();

  // Check if we need to truncate the num
  if (numAsString.replace('.', '').length > n) {
    // Truncate the num to 'n' significant digits
    let truncNum = Number(num.toPrecision(n));
    
    // Check if the toPrecision method converted the num to exponential notation
    if(truncNum.toString().includes('e')) {
      // If it's in exponential notation, we'll convert it back to a num with fixed digits
      truncNum = truncNum.toFixed(n - 1);
    }

    // Convert the num back to a string and append '...'
    return truncNum + '...';
  }

  // If the num was not truncated, return the num as a string
  return numAsString;
}


function docInsert(s) {
	let div = document.createElement('div')
	div.innerHTML = s
	let script = document.currentScript
	script.parentElement.insertBefore(div, script) // Add the newly-created div before script location
}

function wrap({ id = '', cls = '', pos = 'rel', style = '', txt = '', tag = 'div', lbl = '', fn = '', opts = [] }, ...mores) {
	let s = ''
	s += '\n'

	txt += mores.join('')

	let noProp = 'event.stopPropagation(); '

	// prettier-ignore
	let tags = {
    btn:  {stt: '<button ' + (fn.length > 0 ? ' onclick="' + noProp + fn + '" ' : ''), cls:'btn', fin:'>' + txt + '</button>'},
    can:  {stt: '<canvas ', cls:'', fin:'></canvas>'},
    div:  {stt: '<div ' + (fn.length > 0 ? ' onclick="' + fn + '" ' : ''), cls:'', fin:' >' + txt + '</div>'},
    edit: {stt: '<textarea onkeyup="' + fn + '" onchange="' + fn + '"', cls:'', fin:' >' + txt + '</textarea>'},
    inp:  {stt: '<input value="' + txt + '"' + (fn.length > 0 ? '  oninput="' + fn + '" onchange="' + fn + '"' : ''), cls:'input', fin:'>' + (lbl.length > 0 ? '</label>' : '')},
    out:  {stt: '<span ', cls:'output', fin:' >' + txt + '</span>' + (lbl.length > 0 ? '</label>' : '')},
    radio:{stt:'<div ', cls:'radio', fin:'>\n'},
    sel:  {stt: '<select ' + (fn.length > 0 ? ' onchange="' + fn + '"' : ''), cls:'select', fin:'>\n'},
    sld:  {stt:'<input type="range" ' + txt + ' oninput="' + noProp + fn + '" onchange="'  + noProp + fn + '"', cls:'select', fin: '>' + (lbl.length > 0 ? '</label>' : '')},
  }

	let type = tags[tag]

	if (lbl.length > 0) s += '<label class="label">' + lbl + ' '

	s += type.stt
	if (cls.length == 0) cls = type.cls
	if (tag == 'div') style += fn.length > 0 ? ' cursor:pointer;' : ''

	if (id.length > 0) s += ' id="' + id + '"'
	if (cls.length > 0) s += ' class="' + cls + '"'
	if (pos == 'dib') s += ' style="position:relative; display:inline-block;' + style + '"'
	if (pos == 'rel') s += ' style="position:relative; ' + style + '"'
	if (pos == 'abs') s += ' style="position:absolute; ' + style + '"'

	// if (tag == 'sld') s += '>'
	s += type.fin

	if (tag == 'radio') {
		for (let i = 0; i < opts.length; i++) {
			let chk = ''
			if (i == 0) chk = 'checked'
			let idi = id + i
			let lbl = opts[i]
			s += '<input id="' + idi + '" type="radio" name="' + id + '" value="' + lbl.name + '" onclick="' + fn + '(' + i + ');" ' + chk + ' >'
			s += '<label for="' + idi + '">' + lbl.name + ' </label>'
		}
		s += '</div>'
	}
	if (tag == 'sel') {
		for (let i = 0; i < opts.length; i++) {
			let opt = opts[i]
			let idStr = id + i
			let chkStr = opt.name == txt ? ' selected ' : ''
			let descr = opt.hasOwnProperty('descr') ? opt.descr : opt.name
			s += '<option id="' + idStr + '" value="' + opt.name + '"' + chkStr + '>' + descr + '</option>\n'
		}
		s += '</select>'
		if (lbl.length > 0) s += '</label>'
	}

	s += '\n'
	//console.log('wrap', tag + '\n', s + '\n')

	return s.trim()
}
init()
