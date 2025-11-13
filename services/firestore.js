import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  orderBy,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db } from '../firebase.config';

// ==================== PROJECTS ====================
export const projectsService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'projects'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'projects', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(data) {
    const docRef = await addDoc(collection(db, 'projects'), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'projects', id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'projects', id));
  },

  async getByManagerId(managerId) {
    const q = query(collection(db, 'projects'), where('manager_id', '==', managerId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};

// ==================== TASKS ====================
export const tasksService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'tasks'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'tasks', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(data) {
    const docRef = await addDoc(collection(db, 'tasks'), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'tasks', id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'tasks', id));
  },

  async getByProjectId(projectId) {
    const q = query(collection(db, 'tasks'), where('projectId', '==', projectId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};

// ==================== USERS ====================
export const usersService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'users'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'users', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(id, data) {
    // Use auth UID as document ID
    await updateDoc(doc(db, 'users', id), {
      ...data,
      createdAt: serverTimestamp()
    });
    return { id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'users', id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'users', id));
  }
};

// ==================== PRODUCTS ====================
export const productsService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'products'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'products', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(data) {
    const docRef = await addDoc(collection(db, 'products'), {
      ...data,
      createdAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'products', id);
    await updateDoc(docRef, data);
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'products', id));
  }
};

// ==================== PARTNERS ====================
export const partnersService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'partners'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'partners', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(data) {
    const docRef = await addDoc(collection(db, 'partners'), {
      ...data,
      createdAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'partners', id);
    await updateDoc(docRef, data);
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'partners', id));
  },

  async getByRole(role) {
    const q = query(collection(db, 'partners'), where('role', '==', role));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};

// ==================== SALES ORDERS ====================
export const salesOrdersService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'salesOrders'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'salesOrders', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(data) {
    const docRef = await addDoc(collection(db, 'salesOrders'), {
      ...data,
      createdAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'salesOrders', id);
    await updateDoc(docRef, data);
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'salesOrders', id));
  }
};

// ==================== PURCHASE ORDERS ====================
export const purchaseOrdersService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'purchaseOrders'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'purchaseOrders', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(data) {
    const docRef = await addDoc(collection(db, 'purchaseOrders'), {
      ...data,
      createdAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'purchaseOrders', id);
    await updateDoc(docRef, data);
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'purchaseOrders', id));
  }
};

// ==================== INVOICES ====================
export const invoicesService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'invoices'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'invoices', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(data) {
    const docRef = await addDoc(collection(db, 'invoices'), {
      ...data,
      createdAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'invoices', id);
    await updateDoc(docRef, data);
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'invoices', id));
  }
};

// ==================== VENDOR BILLS ====================
export const vendorBillsService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'vendorBills'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'vendorBills', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(data) {
    const docRef = await addDoc(collection(db, 'vendorBills'), {
      ...data,
      createdAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'vendorBills', id);
    await updateDoc(docRef, data);
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'vendorBills', id));
  }
};

// ==================== EXPENSES ====================
export const expensesService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'expenses'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'expenses', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(data) {
    const docRef = await addDoc(collection(db, 'expenses'), {
      ...data,
      createdAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'expenses', id);
    await updateDoc(docRef, data);
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'expenses', id));
  },

  async getByProjectId(projectId) {
    const q = query(collection(db, 'expenses'), where('projectId', '==', projectId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};

// ==================== TIME ENTRIES ====================
export const timeEntriesService = {
  async getAll() {
    const snapshot = await getDocs(collection(db, 'timeEntries'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async getById(id) {
    const docRef = doc(db, 'timeEntries', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  },

  async create(data) {
    const docRef = await addDoc(collection(db, 'timeEntries'), {
      ...data,
      createdAt: serverTimestamp()
    });
    return { id: docRef.id, ...data };
  },

  async update(id, data) {
    const docRef = doc(db, 'timeEntries', id);
    await updateDoc(docRef, data);
    return { id, ...data };
  },

  async delete(id) {
    await deleteDoc(doc(db, 'timeEntries', id));
  },

  async getByTaskId(taskId) {
    const q = query(collection(db, 'timeEntries'), where('taskId', '==', taskId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};
