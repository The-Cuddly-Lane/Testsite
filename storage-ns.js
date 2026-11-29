/* storage-ns.js — keeps this test site's saved settings apart from the live app's.
   The live app (/thecuddlylane-crm/), this test site (/Testsite/) and the v86 reference (/Testsite/v86/) are all on
   the-cuddly-lane.github.io, so the browser gives them ONE shared localStorage: setting the test sheet here used to
   switch the live app on the same phone to the test sheet too. Loaded before app.js, this gives every key a prefix
   ("tst:" here, "v86:" in v86/), so each app keeps its own Spreadsheet ID, key, PIN, feeding ticks and settings.
   On first run it copies the existing (shared) values once, so nobody has to type them again. The live app is not
   touched and keeps the unprefixed keys. */
(function(){
  'use strict';
  try{
    var P=location.pathname.indexOf('/v86/')>=0?'v86:':'tst:';
    var S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem,LS=window.localStorage;
    if(!g.call(LS,P+'__ns')){
      var keys=[];for(var i=0;i<LS.length;i++){var key=LS.key(i);if(key&&/^(tcl_|log_)/.test(key))keys.push(key);}
      keys.forEach(function(key){s.call(LS,P+key,g.call(LS,key));});
      s.call(LS,P+'__ns',new Date().toISOString());
    }
    var ns=function(st,key){return st===LS?P+key:key;};
    S.getItem=function(key){return g.call(this,ns(this,key));};
    S.setItem=function(key,val){return s.call(this,ns(this,key),val);};
    S.removeItem=function(key){return r.call(this,ns(this,key));};
  }catch(e){}
})();
