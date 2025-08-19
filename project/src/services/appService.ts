import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  increment,
  query,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { App } from '../types';

const APPS_COLLECTION = 'apps';

export const appService = {
  async getAllApps(): Promise<App[]> {
    const q = query(collection(db, APPS_COLLECTION), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      downloadCount: doc.data().downloadCount || 0,
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    })) as App[];
  },

  async addApp(appData: Omit<App, 'id' | 'downloadCount' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, APPS_COLLECTION), {
      ...appData,
      downloadCount: 0,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  },

  async updateApp(id: string, appData: Partial<Omit<App, 'id' | 'createdAt'>>): Promise<void> {
    const docRef = doc(db, APPS_COLLECTION, id);
    await updateDoc(docRef, {
      ...appData,
      updatedAt: Timestamp.now(),
    });
  },

  async deleteApp(id: string): Promise<void> {
    const docRef = doc(db, APPS_COLLECTION, id);
    await deleteDoc(docRef);
  },

  async incrementDownloadCount(id: string): Promise<void> {
    const docRef = doc(db, APPS_COLLECTION, id);
    await updateDoc(docRef, {
      downloadCount: increment(1),
      updatedAt: Timestamp.now(),
    });
  },
};