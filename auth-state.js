import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { doc, getDoc } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

window.auth = auth;

onAuthStateChanged(auth, async (user) => {
  const loginBtn = document.querySelector('a[href="login.html"]');
  const mobileLoginBtn = document.querySelector('#mobile-menu a[href="login.html"]');
  
  if (user && loginBtn) {
    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const username = userDoc.exists() ? userDoc.data().fullname : user.email.split('@')[0];
      
      loginBtn.outerHTML = `
        <div class="relative group">
          <button class="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-full border border-white/10 transition-all">
            <div class="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-full flex items-center justify-center text-sm font-bold">
              ${username.charAt(0).toUpperCase()}
            </div>
            <span class="font-semibold max-w-[120px] truncate">${username}</span>
            <i class="fa-solid fa-chevron-down text-xs"></i>
          </button>
          <div class="hidden group-hover:block absolute right-0 mt-2 w-48 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50">
            <div class="p-4 border-b border-white/5">
              <p class="text-sm font-bold truncate">${username}</p>
              <p class="text-xs text-slate-500 truncate">${user.email}</p>
            </div>
            <button onclick="auth.signOut().then(() => location.href='index.html')" class="w-full text-left px-4 py-3 hover:bg-white/5 transition-colors flex items-center gap-3 text-red-400">
              <i class="fa-solid fa-right-from-bracket"></i>
              <span class="font-semibold">Logout</span>
            </button>
          </div>
        </div>
      `;
      
      if (mobileLoginBtn) {
        mobileLoginBtn.outerHTML = `
          <div class="flex flex-col gap-3 w-full">
            <div class="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl">
              <div class="w-10 h-10 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-full flex items-center justify-center font-bold">
                ${username.charAt(0).toUpperCase()}
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-bold truncate">${username}</p>
                <p class="text-xs text-slate-500 truncate">${user.email}</p>
              </div>
            </div>
            <button onclick="auth.signOut().then(() => location.href='index.html')" class="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
              <i class="fa-solid fa-right-from-bracket"></i>
              Logout
            </button>
          </div>
        `;
      }
    } catch (err) {
      console.error('Error fetching user:', err);
    }
  }
});