// firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

// تهيئة Firebase
firebase.initializeApp({
    apiKey: "AIzaSyBKtxMNJ3n_YIsy671sbhlk8Qm1yt5uSB4",
    authDomain: "mostafa-products.firebaseapp.com",
    projectId: "mostafa-products",
    storageBucket: "mostafa-products.firebasestorage.app",
    messagingSenderId: "841270845665",
    appId: "1:841270845665:web:f2f857112688b8b8be57a0"
});



// تهيئة messaging
const messaging = firebase.messaging();

// استقبال الإشعار لو الموقع مقفول
messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: payload.notification.icon
  });
});
