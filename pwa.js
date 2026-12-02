let installPrompt; const installButton=document.getElementById('install-app'); const statusEl=document.getElementById('pwa-status');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;installButton.hidden=false;});
installButton.addEventListener('click',async()=>{if(!installPrompt)return;const prompt=installPrompt;installPrompt=null;installButton.hidden=true;try{await prompt.prompt();await prompt.userChoice;}catch(e){statusEl.textContent='ブラウザのメニューからホーム画面に追加してください。';}});
window.addEventListener('appinstalled',()=>{installButton.hidden=true;installPrompt=null;});
if('serviceWorker' in navigator && window.isSecureContext){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{statusEl.textContent='オフライン利用の準備ができました。';}).catch(()=>{statusEl.textContent='オフライン準備に失敗しました。通信環境をご確認ください。';});}else{statusEl.textContent='インストール・オフライン機能にはHTTPSでの公開が必要です。';}
