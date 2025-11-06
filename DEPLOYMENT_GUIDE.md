# دليل النشر والتشغيل - نظام إدارة المواعيد الطبية

## نظرة عامة
هذا الدليل يوضح كيفية نشر وتشغيل نظام إدارة المواعيد الطبية لمركز د. أحمد قايد سالم.

## متطلبات النظام

### متطلبات التطوير
- Node.js (الإصدار 18 أو أحدث)
- pnpm أو npm
- Git

### متطلبات الإنتاج
- Firebase Project
- خادم ويب (Nginx, Apache, أو خدمة استضافة)

## إعداد Firebase

### 1. إنشاء مشروع Firebase
1. اذهب إلى [Firebase Console](https://console.firebase.google.com/)
2. انقر على "إنشاء مشروع"
3. اتبع الخطوات لإنشاء المشروع

### 2. تفعيل الخدمات المطلوبة
```bash
# تفعيل Authentication
- اذهب إلى Authentication > Sign-in method
- فعّل Email/Password

# تفعيل Firestore Database
- اذهب إلى Firestore Database
- إنشاء قاعدة بيانات في وضع الاختبار

# تفعيل Storage (اختياري)
- اذهب إلى Storage
- إنشاء bucket افتراضي
```

### 3. الحصول على إعدادات Firebase
1. اذهب إلى Project Settings
2. انسخ إعدادات Firebase Config
3. استبدل الإعدادات في `src/lib/firebase.js`

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

## التثبيت والتشغيل

### 1. تثبيت التبعيات
```bash
cd medical-appointments-system
pnpm install
```

### 2. تشغيل بيئة التطوير
```bash
pnpm run dev
```

### 3. بناء المشروع للإنتاج
```bash
pnpm run build
```

## النشر

### 1. النشر على Firebase Hosting
```bash
# تثبيت Firebase CLI
npm install -g firebase-tools

# تسجيل الدخول
firebase login

# تهيئة المشروع
firebase init hosting

# النشر
firebase deploy
```

### 2. النشر على Netlify
1. ارفع مجلد `dist` إلى Netlify
2. أو اربط مستودع Git مع Netlify

### 3. النشر على Vercel
```bash
# تثبيت Vercel CLI
npm install -g vercel

# النشر
vercel --prod
```

## إعداد قاعدة البيانات

### 1. قواعد الأمان في Firestore
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // السماح للمستخدمين المصادق عليهم فقط
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 2. إنشاء البيانات الأولية
```javascript
// مجموعات البيانات المطلوبة:
- patients (المرضى)
- appointments (المواعيد)
- doctors (الأطباء)
- waitingList (قائمة الانتظار)
- settings (الإعدادات)
```

## إعداد المستخدمين

### 1. إنشاء حساب المدير الأول
```bash
# استخدم Firebase Console لإنشاء المستخدم الأول
# أو استخدم واجهة التطبيق بعد النشر
```

### 2. إعداد الصلاحيات
```javascript
// في Firestore، أضف مجموعة users
{
  uid: "user-id",
  role: "admin",
  permissions: ["read", "write", "delete"],
  createdAt: timestamp
}
```

## المراقبة والصيانة

### 1. مراقبة الأداء
- استخدم Firebase Performance Monitoring
- راقب استخدام Firestore
- تحقق من سجلات الأخطاء

### 2. النسخ الاحتياطي
```bash
# تصدير بيانات Firestore
gcloud firestore export gs://your-bucket/backup-folder
```

### 3. التحديثات
```bash
# تحديث التبعيات
pnpm update

# إعادة البناء والنشر
pnpm run build
firebase deploy
```

## استكشاف الأخطاء

### مشاكل شائعة وحلولها

#### 1. خطأ في الاتصال بـ Firebase
```bash
# تحقق من إعدادات Firebase
# تأكد من تفعيل الخدمات المطلوبة
```

#### 2. مشاكل في المصادقة
```bash
# تحقق من إعدادات Authentication
# تأكد من تفعيل Email/Password
```

#### 3. مشاكل في قاعدة البيانات
```bash
# تحقق من قواعد الأمان
# تأكد من وجود الصلاحيات المناسبة
```

## الدعم الفني

للحصول على الدعم الفني:
1. راجع وثائق Firebase الرسمية
2. تحقق من سجلات الأخطاء في Firebase Console
3. استخدم أدوات التطوير في المتصفح

## الأمان

### أفضل الممارسات
1. استخدم HTTPS دائماً
2. فعّل قواعد الأمان في Firestore
3. راجع الصلاحيات بانتظام
4. احتفظ بنسخ احتياطية منتظمة

### تحديثات الأمان
- راقب تحديثات Firebase
- حدّث التبعيات بانتظام
- راجع سجلات الوصول

---

تم إنشاء هذا الدليل لمساعدتك في نشر وإدارة نظام إدارة المواعيد الطبية بنجاح.

