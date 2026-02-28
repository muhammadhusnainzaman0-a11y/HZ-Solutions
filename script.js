// Year
const yearSpan=document.getElementById('year'); if (yearSpan) yearSpan.textContent=new Date().getFullYear();

// WhatsApp link
const phone='923092637271';
const msg=encodeURIComponent('Hi Husnain, I visited your website and would like to discuss services.');
const waUrl=`https://wa.me/${phone}?text=${msg}`;
const waLink=document.getElementById('waLink'); if (waLink) waLink.href=waUrl;
const waBtn=document.getElementById('whatsappBtn'); if (waBtn) waBtn.href=waUrl;

// Pakistan Salary Tax Calculator (illustrative FY slabs; update when slabs change)
function salaryTaxPK(annual){
  const s=+annual; if (!isFinite(s)||s<=0) return 0;
  // Slabs commonly used (PK salaried):
  // 0–600,000: 0%
  // 600,001–1,200,000: 2.5% of amount over 600,000
  // 1,200,001–2,400,000: 15,000 + 12.5% over 1,200,000
  // 2,400,001–3,600,000: 165,000 + 20% over 2,400,000
  // 3,600,001–6,000,000: 405,000 + 25% over 3,600,000
  // 6,000,001–12,000,000: 1,005,000 + 32.5% over 6,000,000
  // 12,000,001 and above: 2,955,000 + 35% over 12,000,000
  let tax=0;
  if (s<=600000) tax=0;
  else if (s<=1200000) tax=(s-600000)*0.025;
  else if (s<=2400000) tax=15000+(s-1200000)*0.125;
  else if (s<=3600000) tax=165000+(s-2400000)*0.20;
  else if (s<=6000000) tax=405000+(s-3600000)*0.25;
  else if (s<=12000000) tax=1005000+(s-6000000)*0.325;
  else tax=2955000+(s-12000000)*0.35;
  return Math.round(tax);
}

const calcTaxBtn=document.getElementById('calcTax');
if (calcTaxBtn){
  calcTaxBtn.addEventListener('click',()=>{
    const val=(document.getElementById('salary').value||'').trim();
    if(!val){document.getElementById('taxResult').textContent='Please enter salary.';return;}
    const t=salaryTaxPK(val);
    document.getElementById('taxResult').textContent=`Estimated annual tax: PKR ${t.toLocaleString()}`;
  });
}

// NPV Calculator
function npv(rate, flows){ const r=rate/100; return flows.reduce((acc,cf,i)=>acc+cf/Math.pow(1+r,i),0);} 
const calcNPVBtn=document.getElementById('calcNPV');
if (calcNPVBtn){
  calcNPVBtn.addEventListener('click',()=>{
    const r=parseFloat(document.getElementById('rate').value||'0');
    const flows=(document.getElementById('flows').value||'').split(',').map(x=>parseFloat(x.trim())).filter(x=>!isNaN(x));
    if(!flows.length){document.getElementById('npvResult').textContent='Enter cash flows.';return;}
    const v=npv(r,flows);
    document.getElementById('npvResult').textContent=`NPV: PKR ${v.toLocaleString(undefined,{maximumFractionDigits:0})}`;
  });
}

// EMI Calculator: P * r * (1+r)^n / ((1+r)^n - 1) where r = monthly rate
const calcEMIBtn=document.getElementById('calcEMI');
if (calcEMIBtn){
  calcEMIBtn.addEventListener('click',()=>{
    const P=+document.getElementById('emiP').value||0;
    const annual=+document.getElementById('emiR').value||0;
    const n=+document.getElementById('emiN').value||0;
    const r=(annual/100)/12; if (P<=0||r<=0||n<=0){document.getElementById('emiResult').textContent='Enter valid inputs.';return;}
    const factor=Math.pow(1+r,n);
    const emi=P*r*factor/(factor-1);
    document.getElementById('emiResult').textContent=`Monthly payment: PKR ${emi.toLocaleString(undefined,{maximumFractionDigits:0})}`;
  });
}
