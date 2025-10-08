
// Basic section switching
document.querySelectorAll('.menu-btn').forEach(b=>{
  b.addEventListener('click', ()=>{
    document.querySelectorAll('.section').forEach(s=>s.style.display='none');
    document.getElementById(b.dataset.section).style.display='block';
  });
});

function showImage(name){
  const modal = document.getElementById('imgModal');
  const img = document.getElementById('modalImg');
  img.src = 'assets/images/' + name;
  modal.style.display = 'flex';
}

// RC calc - same formula for cutoff: fc = 1/(2*pi*R*C)
function calcRC(isLowpass){
  const unknown = document.getElementById('rc_unknown').value;
  const R = parseFloat(document.getElementById('rc_r').value);
  const C = parseFloat(document.getElementById('rc_c').value);
  const fc = parseFloat(document.getElementById('rc_fc').value);
  const res = document.getElementById('rc_result');
  const twoPi = 2*Math.PI;
  try{
    if(unknown==='fc'){
      if(!R || !C) throw 'Need R and C';
      const val = 1/(twoPi*R*C);
      res.innerText = `Cutoff (fc) ≈ ${val.toExponential(6)} Hz`;
    } else if(unknown==='r'){
      if(!fc || !C) throw 'Need fc and C';
      const val = 1/(twoPi*fc*C);
      res.innerText = `R ≈ ${val.toExponential(6)} Ω`;
    } else if(unknown==='c'){
      if(!fc || !R) throw 'Need fc and R';
      const val = 1/(twoPi*fc*R);
      res.innerText = `C ≈ ${val.toExponential(6)} F`;
    }
  } catch(e){ res.innerText = 'Error: '+e; }
}

// LC resonance f0 = 1/(2*pi*sqrt(L*C))
function calcLC(){
  const unknown = document.getElementById('lc_unknown').value;
  let L = parseFloat(document.getElementById('lc_l').value);
  let C = parseFloat(document.getElementById('lc_c').value);
  let f0 = parseFloat(document.getElementById('lc_f0').value);
  const res = document.getElementById('lc_result');
  try{
    if(unknown==='f0'){
      if(!L || !C) throw 'Need L and C';
      const val = 1/(2*Math.PI*Math.sqrt(L*C));
      res.innerText = `f₀ ≈ ${val.toExponential(6)} Hz`;
    } else if(unknown==='l'){
      if(!f0 || !C) throw 'Need f0 and C';
      const val = 1/((2*Math.PI*f0)**2 * C);
      res.innerText = `L ≈ ${val.toExponential(6)} H`;
    } else if(unknown==='c'){
      if(!f0 || !L) throw 'Need f0 and L';
      const val = 1/((2*Math.PI*f0)**2 * L);
      res.innerText = `C ≈ ${val.toExponential(6)} F`;
    }
  } catch(e){ res.innerText = 'Error: '+e; }
}

// Series RLC simple bandpass basics
function calcRLC(){
  const R = parseFloat(document.getElementById('rl_r').value);
  const L = parseFloat(document.getElementById('rl_l').value);
  const C = parseFloat(document.getElementById('rl_c').value);
  const res = document.getElementById('rl_result');
  try{
    if(!R || !L || !C) throw 'Need R, L, and C';
    const f0 = 1/(2*Math.PI*Math.sqrt(L*C));
    const bandwidth = R/(2*Math.PI*L); // series RLC approx
    const Q = f0 / bandwidth;
    res.innerText = `f₀ ≈ ${f0.toFixed(3)} Hz, BW ≈ ${bandwidth.toFixed(3)} Hz, Q ≈ ${Q.toFixed(3)}`;
  } catch(e){ res.innerText = 'Error: '+e; }
}

// Integrator
function calcIntegrator(){
  const R = parseFloat(document.getElementById('int_r').value);
  const C = parseFloat(document.getElementById('int_c').value);
  const res = document.getElementById('int_result');
  try{
    if(!R || !C) throw 'Need R and C';
    const tau = R*C;
    res.innerText = `Time constant τ = RC = ${tau} s. Integrator gain K = 1/(RC) (for op-amp config) => ${ (1/(R*C)).toExponential(6) }`;
  } catch(e){ res.innerText = 'Error: '+e; }
}

// Differentiator (ideal) K = R*C typically appears, show corner
function calcDifferentiator(){
  const R = parseFloat(document.getElementById('diff_r').value);
  const C = parseFloat(document.getElementById('diff_c').value);
  const res = document.getElementById('diff_result');
  try{
    if(!R || !C) throw 'Need R and C';
    res.innerText = `Differentiator constant ≈ RC = ${ (R*C).toExponential(6) } (units: seconds). Frequency response depends on components.`;
  } catch(e){ res.innerText = 'Error: '+e; }
}

// Hartley approx: L_total = L1 + L2 (coupling ignored) f0 = 1/(2π*sqrt(L_total*C))
function calcHartley(){
  const L1 = parseFloat(document.getElementById('hart_l1').value) || 0;
  const L2 = parseFloat(document.getElementById('hart_l2').value) || 0;
  const C = parseFloat(document.getElementById('hart_c').value) || 0;
  const res = document.getElementById('hart_result');
  try{
    const Ltot = L1 + L2;
    if(!Ltot || !C) throw 'Need L1, L2, and C';
    const f0 = 1/(2*Math.PI*Math.sqrt(Ltot*C));
    res.innerText = `Approx f₀ ≈ ${f0.toFixed(3)} Hz (neglects coupling/mutual inductance).`;
  } catch(e){ res.innerText = 'Error: '+e; }
}

// Colpitts: use series equivalent Ceq = (C1*C2)/(C1+C2)
function calcColpitts(){
  const C1 = parseFloat(document.getElementById('colp_c1').value) || 0;
  const C2 = parseFloat(document.getElementById('colp_c2').value) || 0;
  const L = parseFloat(document.getElementById('colp_l').value) || 0;
  const res = document.getElementById('colp_result');
  try{
    if(!C1 || !C2 || !L) throw 'Need C1, C2, and L';
    const Ceq = (C1*C2)/(C1+C2);
    const f0 = 1/(2*Math.PI*Math.sqrt(L*Ceq));
    res.innerText = `Approx f₀ ≈ ${f0.toFixed(3)} Hz (uses C_eq series).`;
  } catch(e){ res.innerText = 'Error: '+e; }
}

// Resistor color decode (simple 4-band mapping)
function decodeColor(){
  const map = {
    black:0, brown:1, red:2, orange:3, yellow:4, green:5, blue:6, violet:7, grey:8, white:9
  };
  const tolmap = { gold:5, silver:10 };
  const b1 = document.getElementById('band1').value.toLowerCase();
  const b2 = document.getElementById('band2').value.toLowerCase();
  const b3 = document.getElementById('band3').value.toLowerCase();
  const b4 = document.getElementById('band4').value.toLowerCase();
  const res = document.getElementById('color_result');
  try{
    if(!(b1 in map) || !(b2 in map)) throw 'Invalid color for band1/band2';
    if(!(b3 in map) && !(b3 in {'gold':-1,'silver':-2})) throw 'Invalid multiplier color';
    const v = (map[b1]*10 + map[b2]) * Math.pow(10, map[b3]||0);
    const tol = tolmap[b4] ? `${tolmap[b4]}%` : (map[b4]!==undefined? `${Math.pow(10,map[b4])}%` : '±20%');
    res.innerText = `Value ≈ ${v} Ω, tolerance ${tol}`;
  } catch(e){ res.innerText = 'Error: '+e; }
}

// SMD decode simple: 3-digit and 4-digit rules
function decodeSMD(){
  const code = (document.getElementById('smd_code').value||'').trim();
  const res = document.getElementById('smd_result');
  try{
    if(!code) throw 'Enter SMD code';
    if(code.length===3 && /^[0-9]{3}$/.test(code)){
      const digits = code.substring(0,2);
      const mult = parseInt(code[2]);
      const val = parseInt(digits) * Math.pow(10,mult);
      res.innerText = `3-digit SMD ≈ ${val} Ω`;
      return;
    } else if(code.length===4 && /^[0-9]{4}$/.test(code)){
      const digits = code.substring(0,3);
      const mult = parseInt(code[3]);
      const val = parseInt(digits) * Math.pow(10,mult);
      res.innerText = `4-digit SMD ≈ ${val} Ω`;
      return;
    } else {
      res.innerText = 'Unrecognized format. Common: 3-digit (e.g., 472 => 4.7k) or 4-digit.';
    }
  } catch(e){ res.innerText = 'Error: '+e; }
}

// Closest E12 series (simple)
function calcPreferred(){
  const v = parseFloat(document.getElementById('res_val').value);
  const out = document.getElementById('pref_result');
  const E12 = [1.0,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2];
  try{
    if(!v) throw 'Enter a value';
    // normalize to 1..10
    const exp = Math.floor(Math.log10(v));
    const norm = v / Math.pow(10,exp);
    let best = E12[0], bestDiff = Math.abs(norm-E12[0]);
    for(const e of E12){ const d = Math.abs(norm-e); if(d<bestDiff){bestDiff=d; best=e;} }
    const candidate = best * Math.pow(10,exp);
    out.innerText = `Closest E12 ≈ ${candidate} Ω`;
  } catch(e){ out.innerText = 'Error: '+e; }
}
