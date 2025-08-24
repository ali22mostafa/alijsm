

  // 🔑 إعداد Firebase


  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }


  const messaging = firebase.messaging();

  // ✅ طلب إذن من العميل + تخزين التوكن
  function requestPermission() {
    messaging.requestPermission()
      .then(() => messaging.getToken())
      .then((token) => {
        console.log("🔑 User Token:", token);

        // 👇 هنا هنخزن التوكن في Firestore
        // مثلاً العميل مسجل برقم تليفون
        const userPhone = localStorage.getItem("userPhone") || "unknown"; 

        db.collection("clientsTokens").doc(userPhone).set({
          phone: userPhone,
          token: token,
          updatedAt: new Date()
        }).then(() => {
          console.log("✅ Token saved in Firestore");
        }).catch((err) => {
          console.error("❌ Error saving token:", err);
        });
      })
      .catch((err) => console.log("❌ رفض الإذن:", err));
  }

  // ✅ استقبال الإشعارات لما الموقع مفتوح
  messaging.onMessage((payload) => {
    console.log("📩 إشعار جديد:", payload);
    new Notification(payload.notification.title, {
      body: payload.notification.body,
      icon: payload.notification.icon
    });
  });

  // تشغيل
  requestPermission();

