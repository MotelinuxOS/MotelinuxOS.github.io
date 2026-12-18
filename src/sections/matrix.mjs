// A stepped M drawn on the same rectangular grid as the page.
const rows=['00000000000','11000000011','11100000111','11110001111','11011011011','11001110011','11000100011','11000000011','11000000011','00000000000'];
export default rows.join('').split('').map((cell,index)=>{
  const angle=(index%5)*45;
  return cell==='1'?`<i style="--angle:${angle}deg"></i>`:'<i></i>';
}).join('');
