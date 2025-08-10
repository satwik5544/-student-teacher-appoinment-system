// firebase.js
const firebaseConfig = {
  apiKey: "AIzaSyDQ5IZzSekYNEn07jwYjxnU1ErdbxWIJOA",
  authDomain: "student-teacher-appointm-6e478.firebaseapp.com",
  projectId: "student-teacher-appointm-6e478",
  storageBucket: "student-teacher-appointm-6e478.firebasestorage.app",
  messagingSenderId: "75225584432",
  appId: "1:75225584432:web:a9f5f9880702f210196ef5"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
