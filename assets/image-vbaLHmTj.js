function a(r){return new Promise((e,n)=>{const o=new Image;o.onload=()=>e(o),o.onerror=()=>n(new Error(`picture did not load: ${r}`)),o.src=r})}export{a as l};
