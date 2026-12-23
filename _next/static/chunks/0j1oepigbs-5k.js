(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,2212,a=>{"use strict";var b=a.i(91398),c=a.i(58678),d=a.i(41041);let e=`
(function () {
  var FAIL_AFTER_MS = 1200;

  function showFailure() {
    var busy = document.getElementById('signin-busy');
    var failed = document.getElementById('signin-failed');
    if (busy) busy.style.display = 'none';
    if (failed) failed.style.display = 'block';
  }

  // Deferred so the failure text cannot flash while the browser is already
  // acting on the redirect below.
  var timer = setTimeout(showFailure, FAIL_AFTER_MS);

  try {
    var raw = window.location.hash.charAt(0) === '#'
      ? window.location.hash.slice(1)
      : window.location.hash;
    if (!raw) return;

    var frag = new URLSearchParams(raw);
    var token = frag.get('access_token');
    if (!token) return;

    // Only a sign-in this browser started may store a token. Without this
    // check, a link carrying someone else's token in its fragment would
    // silently sign the visitor into that account (session fixation). The
    // marker is set by startLogin just before leaving for the hosted login.
    var started = parseInt(window.localStorage.getItem(${JSON.stringify(d.c)}) || '0', 10);
    window.localStorage.removeItem(${JSON.stringify(d.c)});
    if (!started || Date.now() - started > ${d.d}) return;

    window.localStorage.setItem(${JSON.stringify(d.g)}, token);

    // A same-site path only. Browsers read a backslash as a slash, so a path
    // starting slash-backslash would leave the site; control characters are
    // refused for the same reason.
    var dest = frag.get('redirect');
    function safePath(p) {
      if (!p || p.charAt(0) !== '/' || p.charAt(1) === '/') return false;
      for (var i = 0; i < p.length; i++) {
        var c = p.charCodeAt(i);
        if (c === 92 || c < 32 || c === 127) return false; // backslash, controls
      }
      return true;
    }
    if (!safePath(dest)) dest = '/';

    clearTimeout(timer);
    // replace, not assign: the callback must not be a back-button destination,
    // or going back re-enters a flow whose one-shot code is already spent. The
    // fragment goes with it, so the token leaves the address bar and the
    // browser's history.
    window.location.replace(dest);
  } catch (e) {
    // A private window, or storage disabled. The timer above reveals the
    // failure message rather than redirecting to a page that would look
    // signed out anyway.
  }
})();
`;a.s(["__N_SSG",0,!0,"default",0,function(){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(c.default,{children:(0,b.jsx)("script",{dangerouslySetInnerHTML:{__html:e}})}),(0,b.jsxs)("main",{style:{padding:"3rem",textAlign:"center"},children:[(0,b.jsx)("p",{id:"signin-busy",children:"Signing you in…"}),(0,b.jsxs)("div",{id:"signin-failed",style:{display:"none"},children:[(0,b.jsx)("h1",{children:"Sign-in did not complete"}),(0,b.jsx)("p",{children:"The sign-in link was not valid, or it had already been used."}),(0,b.jsxs)("p",{children:[(0,b.jsx)("a",{href:"/",children:"Return to the site"})," and try again."]})]})]})]})}])},66794,(a,b,c)=>{let d="/auth/callback";(window.__NEXT_P=window.__NEXT_P||[]).push([d,()=>a.r(2212)]),b.hot&&b.hot.dispose(function(){window.__NEXT_P.push([d])})},28805,a=>{a.v(b=>Promise.all(["static/chunks/3wiifk_yxy-s_.js"].map(b=>a.l(b))).then(()=>b(79466)))},48761,a=>{a.v(b=>Promise.all(["static/chunks/3-l7h7frajj3a.js"].map(b=>a.l(b))).then(()=>b(93594)))}]);