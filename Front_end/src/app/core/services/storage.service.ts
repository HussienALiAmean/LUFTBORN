import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StorageService {
  
  set<T>(key: string, value: T, session = false): void {
    const storage = session ? sessionStorage : localStorage;
    storage.setItem(key, JSON.stringify(value)as string);
  }

  get<T>(key: string, session = false): T | null {
    const storage = session ? sessionStorage : localStorage;
    const item = storage.getItem(key);
    return item ? JSON.parse(item) as T : null;
  }

  remove(key: string, session = false): void { 
    const storage = session ? sessionStorage : localStorage;
    storage.removeItem(key);
  }

  clear(session = false): void {
    const storage = session ? sessionStorage : localStorage;
    storage.clear();
  }
}
