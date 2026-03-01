// 原本的程式碼是給預覽環境用的：
const firebaseConfig = {
  apiKey: "AIzaSyBT_mBPE2M4n9fPubnQh5EN5yURWD3ESOA",
  authDomain: "typs-clean-score.firebaseapp.com",
  projectId: "typs-clean-score",
  storageBucket: "typs-clean-score.firebasestorage.app",
  messagingSenderId: "296338202985",
  appId: "1:296338202985:web:4adc687a4f277357c45df8",
  measurementId: "G-8D3V22Q976"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = "typs-clean-score"; // 這裡改成您的專案名稱