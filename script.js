function calculateFence(){
  const feet = Number(document.getElementById('feet').value || 0);
  const material = Number(document.getElementById('material').value || 0);
  const gates = Number(document.getElementById('gates').value || 0);
  const difficulty = Number(document.getElementById('difficulty').value || 1);
  const gateCost = gates * 500;
  const base = feet * material;
  const total = Math.round((base + gateCost) * difficulty);
  document.getElementById('result').textContent = total.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  let note = 'This estimate includes material, gate allowance, and labor difficulty.';
  if(total > 25000) note = 'This is a larger project. Consider phasing sections and getting multiple contractor quotes.';
  if(total < 5000) note = 'This appears to be a smaller project. Confirm corner bracing, gates, and minimum labor charges.';
  document.getElementById('recommendation').textContent = note;
}
if(document.getElementById('feet')) calculateFence();
