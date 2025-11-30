// Offline storage management using IndexedDB
export interface QRScanQueue {
  id: string
  qrData: any
  timestamp: number
  synced: boolean
}

export interface AnomalyQueue {
  id: string
  anomalyData: any
  timestamp: number
  synced: boolean
}

export interface CachedData {
  key: string
  data: any
  timestamp: number
  expiresAt: number
}

class OfflineStorage {
  private dbName = "domainebini-offline"
  private version = 1
  private db: IDBDatabase | null = null

  async init() {
    return new Promise<void>((resolve, reject) => {
      if (typeof window === "undefined") {
        resolve()
        return
      }

      const request = indexedDB.open(this.dbName, this.version)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        this.db = request.result
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result

        // Create object stores
        if (!db.objectStoreNames.contains("qrScans")) {
          db.createObjectStore("qrScans", { keyPath: "id" })
        }
        if (!db.objectStoreNames.contains("anomalies")) {
          db.createObjectStore("anomalies", { keyPath: "id" })
        }
        if (!db.objectStoreNames.contains("cache")) {
          db.createObjectStore("cache", { keyPath: "key" })
        }
      }
    })
  }

  async addQRScan(scan: QRScanQueue) {
    if (!this.db) await this.init()
    const transaction = this.db!.transaction(["qrScans"], "readwrite")
    const store = transaction.objectStore("qrScans")
    return store.add(scan)
  }

  async getQRScans(): Promise<QRScanQueue[]> {
    if (!this.db) await this.init()
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["qrScans"], "readonly")
      const store = transaction.objectStore("qrScans")
      const request = store.getAll()
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  async addAnomaly(anomaly: AnomalyQueue) {
    if (!this.db) await this.init()
    const transaction = this.db!.transaction(["anomalies"], "readwrite")
    const store = transaction.objectStore("anomalies")
    return store.add(anomaly)
  }

  async getAnomalies(): Promise<AnomalyQueue[]> {
    if (!this.db) await this.init()
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["anomalies"], "readonly")
      const store = transaction.objectStore("anomalies")
      const request = store.getAll()
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  async setCache(key: string, data: any, ttl = 3600000) {
    if (!this.db) await this.init()
    const cacheData: CachedData = {
      key,
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + ttl,
    }
    const transaction = this.db!.transaction(["cache"], "readwrite")
    const store = transaction.objectStore("cache")
    return store.put(cacheData)
  }

  async getCache(key: string): Promise<any | null> {
    if (!this.db) await this.init()
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["cache"], "readonly")
      const store = transaction.objectStore("cache")
      const request = store.get(key)
      request.onsuccess = () => {
        const result = request.result as CachedData
        if (!result) {
          resolve(null)
          return
        }
        // Check if expired
        if (result.expiresAt < Date.now()) {
          resolve(null)
          return
        }
        resolve(result.data)
      }
      request.onerror = () => reject(request.error)
    })
  }

  async clearSyncedItems() {
    if (!this.db) await this.init()
    // Clear synced QR scans
    const qrTransaction = this.db!.transaction(["qrScans"], "readwrite")
    const qrStore = qrTransaction.objectStore("qrScans")
    const qrRequest = qrStore.getAll()
    qrRequest.onsuccess = () => {
      const scans = qrRequest.result as QRScanQueue[]
      scans.forEach((scan) => {
        if (scan.synced) {
          qrStore.delete(scan.id)
        }
      })
    }

    // Clear synced anomalies
    const anomalyTransaction = this.db!.transaction(["anomalies"], "readwrite")
    const anomalyStore = anomalyTransaction.objectStore("anomalies")
    const anomalyRequest = anomalyStore.getAll()
    anomalyRequest.onsuccess = () => {
      const anomalies = anomalyRequest.result as AnomalyQueue[]
      anomalies.forEach((anomaly) => {
        if (anomaly.synced) {
          anomalyStore.delete(anomaly.id)
        }
      })
    }
  }
}

export const offlineStorage = new OfflineStorage()

// Initialize on load
if (typeof window !== "undefined") {
  offlineStorage.init()
}
