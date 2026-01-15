const display = document.getElementById('display');
const indicator = document.getElementById('mode-indicator');

function toggleMode(mode) {
    const isMath = mode === 'math';
    document.getElementById('math-grid').classList.toggle('hidden', !isMath);
    document.getElementById('string-grid').classList.toggle('hidden', isMath);
    document.getElementById('mathTab').classList.toggle('active', isMath);
    document.getElementById('strTab').classList.toggle('active', !isMath);
    indicator.innerText = isMath ? "SCIENTIFIC" : "STRING PRO";
    allClear();
}

function append(val) { display.value += val; }
function backspace() { display.value = display.value.slice(0, -1); }
function allClear() {
    display.value = '';
    document.getElementById('s1').value = '';
    document.getElementById('s2').value = '';
}

function calculate() {
    try {
        let result = eval(display.value);
        display.value = Number.isInteger(result) ? result : result.toFixed(4);
    } catch {
        display.value = "Error";
    }
}

function sciOp(type) {
    let val = parseFloat(display.value) || 0;
    switch(type) {
        case 'sin': display.value = Math.sin(val * Math.PI / 180).toFixed(4); break;
        case 'cos': display.value = Math.cos(val * Math.PI / 180).toFixed(4); break;
        case 'tan': display.value = Math.tan(val * Math.PI / 180).toFixed(4); break;
        case 'log': display.value = Math.log10(val).toFixed(4); break;
        case 'pow': display.value += "**"; break; // User enters power after this
        case 'sqrt': display.value = Math.sqrt(val).toFixed(4); break;
    }
}

function stringOp(type) {
    const a = document.getElementById('s1').value;
    const b = document.getElementById('s2').value;
    let res = "";

    switch(type) {
        case 'concat': res = a + b; break;
        case 'join': res = a + " " + b; break;
        case 'repeat': 
            let count = parseInt(b) || 0;
            res = a.repeat(count);
            break;
        case 'swap':
            document.getElementById('s1').value = b;
            document.getElementById('s2').value = a;
            return;
        case 'contains':
            res = a.includes(b) ? "Yes, contains B" : "No match";
            break;
        case 'replace':
            res = a.split(b).join("[REPLACED]");
            break;
        case 'slug':
            res = a.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
            break;
    }
    display.value = res;
}