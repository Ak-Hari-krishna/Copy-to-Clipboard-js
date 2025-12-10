let inputEle = document.getElementById('copy');
let btn=document.getElementById('btn');
function copy(){
    inputEle.select();
    document.execCommand('copy');
    let msg=document.getElementById('msg');
    msg.textContent= 'Text copied to Clipboard';
};