// Firebase services for data management
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  onSnapshot,
  serverTimestamp 
} from 'firebase/firestore';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile,
  sendPasswordResetEmail 
} from 'firebase/auth';
import { db, auth } from '../lib/firebase';

// ==================== Authentication Services ====================

export const authService = {
  // تسجيل الدخول
  async signIn(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: userCredential.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // إنشاء حساب جديد
  async signUp(email, password, displayName) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName });
      return { success: true, user: userCredential.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // تسجيل الخروج
  async signOut() {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // إعادة تعيين كلمة المرور
  async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ==================== Patients Services ====================

export const patientsService = {
  // جلب جميع المرضى
  async getAllPatients() {
    try {
      const querySnapshot = await getDocs(collection(db, 'patients'));
      const patients = [];
      querySnapshot.forEach((doc) => {
        patients.push({ id: doc.id, ...doc.data() });
      });
      return { success: true, data: patients };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // جلب مريض بالمعرف
  async getPatientById(patientId) {
    try {
      const docRef = doc(db, 'patients', patientId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
      } else {
        return { success: false, error: 'المريض غير موجود' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // إضافة مريض جديد
  async addPatient(patientData) {
    try {
      const docRef = await addDoc(collection(db, 'patients'), {
        ...patientData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // تحديث بيانات مريض
  async updatePatient(patientId, patientData) {
    try {
      const docRef = doc(db, 'patients', patientId);
      await updateDoc(docRef, {
        ...patientData,
        updatedAt: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // حذف مريض
  async deletePatient(patientId) {
    try {
      await deleteDoc(doc(db, 'patients', patientId));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // البحث في المرضى
  async searchPatients(searchTerm) {
    try {
      const q = query(
        collection(db, 'patients'),
        where('name', '>=', searchTerm),
        where('name', '<=', searchTerm + '\uf8ff')
      );
      const querySnapshot = await getDocs(q);
      const patients = [];
      querySnapshot.forEach((doc) => {
        patients.push({ id: doc.id, ...doc.data() });
      });
      return { success: true, data: patients };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ==================== Appointments Services ====================

export const appointmentsService = {
  // جلب جميع المواعيد
  async getAllAppointments() {
    try {
      const q = query(collection(db, 'appointments'), orderBy('date', 'desc'));
      const querySnapshot = await getDocs(q);
      const appointments = [];
      querySnapshot.forEach((doc) => {
        appointments.push({ id: doc.id, ...doc.data() });
      });
      return { success: true, data: appointments };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // جلب مواعيد بتاريخ محدد
  async getAppointmentsByDate(date) {
    try {
      const q = query(
        collection(db, 'appointments'),
        where('date', '==', date),
        orderBy('time', 'asc')
      );
      const querySnapshot = await getDocs(q);
      const appointments = [];
      querySnapshot.forEach((doc) => {
        appointments.push({ id: doc.id, ...doc.data() });
      });
      return { success: true, data: appointments };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // إضافة موعد جديد
  async addAppointment(appointmentData) {
    try {
      const docRef = await addDoc(collection(db, 'appointments'), {
        ...appointmentData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // تحديث موعد
  async updateAppointment(appointmentId, appointmentData) {
    try {
      const docRef = doc(db, 'appointments', appointmentId);
      await updateDoc(docRef, {
        ...appointmentData,
        updatedAt: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // حذف موعد
  async deleteAppointment(appointmentId) {
    try {
      await deleteDoc(doc(db, 'appointments', appointmentId));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // جلب مواعيد مريض محدد
  async getPatientAppointments(patientId) {
    try {
      const q = query(
        collection(db, 'appointments'),
        where('patientId', '==', patientId),
        orderBy('date', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const appointments = [];
      querySnapshot.forEach((doc) => {
        appointments.push({ id: doc.id, ...doc.data() });
      });
      return { success: true, data: appointments };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ==================== Doctors Services ====================

export const doctorsService = {
  // جلب جميع الأطباء
  async getAllDoctors() {
    try {
      const querySnapshot = await getDocs(collection(db, 'doctors'));
      const doctors = [];
      querySnapshot.forEach((doc) => {
        doctors.push({ id: doc.id, ...doc.data() });
      });
      return { success: true, data: doctors };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // إضافة طبيب جديد
  async addDoctor(doctorData) {
    try {
      const docRef = await addDoc(collection(db, 'doctors'), {
        ...doctorData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // تحديث بيانات طبيب
  async updateDoctor(doctorId, doctorData) {
    try {
      const docRef = doc(db, 'doctors', doctorId);
      await updateDoc(docRef, {
        ...doctorData,
        updatedAt: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // حذف طبيب
  async deleteDoctor(doctorId) {
    try {
      await deleteDoc(doc(db, 'doctors', doctorId));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ==================== Waiting List Services ====================

export const waitingListService = {
  // جلب قائمة الانتظار
  async getWaitingList() {
    try {
      const q = query(
        collection(db, 'waitingList'),
        orderBy('priority', 'desc'),
        orderBy('arrivalTime', 'asc')
      );
      const querySnapshot = await getDocs(q);
      const waitingList = [];
      querySnapshot.forEach((doc) => {
        waitingList.push({ id: doc.id, ...doc.data() });
      });
      return { success: true, data: waitingList };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // إضافة مريض لقائمة الانتظار
  async addToWaitingList(patientData) {
    try {
      const docRef = await addDoc(collection(db, 'waitingList'), {
        ...patientData,
        arrivalTime: serverTimestamp(),
        status: 'waiting'
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // تحديث حالة مريض في قائمة الانتظار
  async updateWaitingStatus(waitingId, status) {
    try {
      const docRef = doc(db, 'waitingList', waitingId);
      await updateDoc(docRef, {
        status,
        updatedAt: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // إزالة مريض من قائمة الانتظار
  async removeFromWaitingList(waitingId) {
    try {
      await deleteDoc(doc(db, 'waitingList', waitingId));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ==================== Settings Services ====================

export const settingsService = {
  // جلب الإعدادات
  async getSettings() {
    try {
      const docRef = doc(db, 'settings', 'clinic');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { success: true, data: docSnap.data() };
      } else {
        return { success: false, error: 'الإعدادات غير موجودة' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // تحديث الإعدادات
  async updateSettings(settingsData) {
    try {
      const docRef = doc(db, 'settings', 'clinic');
      await updateDoc(docRef, {
        ...settingsData,
        updatedAt: serverTimestamp()
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ==================== Real-time Listeners ====================

export const realtimeService = {
  // مراقبة المواعيد في الوقت الفعلي
  onAppointmentsChange(callback) {
    const q = query(collection(db, 'appointments'), orderBy('date', 'desc'));
    return onSnapshot(q, (querySnapshot) => {
      const appointments = [];
      querySnapshot.forEach((doc) => {
        appointments.push({ id: doc.id, ...doc.data() });
      });
      callback(appointments);
    });
  },

  // مراقبة قائمة الانتظار في الوقت الفعلي
  onWaitingListChange(callback) {
    const q = query(
      collection(db, 'waitingList'),
      orderBy('priority', 'desc'),
      orderBy('arrivalTime', 'asc')
    );
    return onSnapshot(q, (querySnapshot) => {
      const waitingList = [];
      querySnapshot.forEach((doc) => {
        waitingList.push({ id: doc.id, ...doc.data() });
      });
      callback(waitingList);
    });
  }
};

// ==================== Statistics Services ====================

export const statisticsService = {
  // إحصائيات اليوم
  async getTodayStats() {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      // مواعيد اليوم
      const appointmentsQuery = query(
        collection(db, 'appointments'),
        where('date', '==', today)
      );
      const appointmentsSnapshot = await getDocs(appointmentsQuery);
      
      // المرضى الجدد اليوم
      const patientsQuery = query(
        collection(db, 'patients'),
        where('createdAt', '>=', new Date(today))
      );
      const patientsSnapshot = await getDocs(patientsQuery);
      
      return {
        success: true,
        data: {
          todayAppointments: appointmentsSnapshot.size,
          newPatients: patientsSnapshot.size,
          // يمكن إضافة المزيد من الإحصائيات هنا
        }
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

