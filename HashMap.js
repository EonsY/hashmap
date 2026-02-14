import { LinkedLists, Node } from "./LinkedLists.js";

class HashMap {

    constructor(initialCapacity = 16) {
        this.buckets = new Array(initialCapacity).fill(null).map(() => new LinkedLists())
        this.capacity = initialCapacity
        this.loadFactor = 0.75
    }

    _hash (key) {
        let hashCode = 0

        const primeNumber = 31
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity
        }

        console.log(hashCode)
        return hashCode
    }

    resize () {
        this.capacity = this.capacity * 2

        let oldBuckets = this.buckets
        this.buckets = new Array(this.capacity).fill(null).map(() => new LinkedLists())
        let newBuckets = this.buckets

        oldBuckets.forEach(nodeList => {
            if (nodeList.head !== null) {

                let current = nodeList.head
                let index = this._hash(current.key)
                let newNodeList = newBuckets[index]

                if (newNodeList.head === null) {
                    newNodeList.head = new Node (current.key, current.value)
                } else {
                    newNodeList.append(current.key, current.value)
                }

                while (current.next !== null) {

                    current = current.next
                    index = this._hash(current.key)
                    newNodeList = newBuckets[index]

                    if (newNodeList.head === null) {
                        newNodeList.head = new Node (current.key, current.value)
                    } else {
                        newNodeList.append(current.key, current.value)
                    }

                }
            }
        })
    }

    length () {
        const bucketList = this.buckets
        let counter = 0

        bucketList.forEach(nodeList => {
            if (nodeList.head !== null) {
                let current = nodeList.head
                counter++
                while (current.next !== null) {
                    current = current.next
                    counter++
                }
            }
        })

        return counter
    }

    set (key, value) {
        if (this.length(this.buckets[this._hash(key)]) >= this.loadFactor * this.capacity) this.resize()

        const index = this._hash(key)
        const nodeList = this.buckets[index]

        if (nodeList.head === null) {
            nodeList.head = new Node(key, value)
        } else {
            nodeList.append(key, value)
        }
    }

    get (key) {
        const index = this._hash(key)
        const nodeList = this.buckets[index]

        if (nodeList.head === null) {
            return null
        }

        let current = nodeList.head
        let outputArray = [key]

        while (current.next !== null) {
            if (current.key === key) outputArray.push(current.value)
            current = current.next
        }

        outputArray.push(current.value)

        return outputArray
    }

    has (key) {
        const index = this._hash(key)
        const nodeList = this.buckets[index]

        if (nodeList.head === null) {
            return false
        }

        let current = nodeList.head

        while (current.next !== null) {
            if (current.key === key) return true
            current = current.next
        }

        if (current.key === key) {
            return true
        }

        return false
    }

    remove (key) {
        const index = this._hash(key);
        const nodeList = this.buckets[index];

        if (nodeList.head === null) return false;

        let current = nodeList.head;
        let previous = null;
        let wasRemoved = false;

        while (current !== null) {
            if (current.key === key) {
                if (previous === null) {
                    nodeList.head = current.next;
                } else {
                    previous.next = current.next;
                }
                wasRemoved = true;
                current = current.next; 
            } else {
                previous = current;
                current = current.next;
            }
        }
        return wasRemoved;
    }

    clear (initialCapacity = 16) {
        this.buckets = new Array(initialCapacity).fill(null).map(() => new LinkedLists())
    }

    keys () {
        const bucketList = this.buckets
        let keysArray = []

        bucketList.forEach(nodeList => {
            if (nodeList.head !== null) {
                let current = nodeList.head
                keysArray.push(current.key)
                while (current.next !== null) {
                    current = current.next
                    keysArray.push(current.key)
                }
            }
        })

        return keysArray
    }

    values () {
        const bucketList = this.buckets
        let valueArray = []

        bucketList.forEach(nodeList => {
            if (nodeList.head !== null) {
                let current = nodeList.head
                valueArray.push(current.value)
                while (current.next !== null) {
                    current = current.next
                    valueArray.push(current.value)
                }
            }
        })

        return valueArray
    }

    entries () {
        const bucketList = this.buckets
        let entriesArray = []

        bucketList.forEach(nodeList => {
            if (nodeList.head !== null) {
                let current = nodeList.head
                entriesArray.push([current.key, current.value])
                while (current.next !== null) {
                    current = current.next
                    entriesArray.push([current.key, current.value])
                }
            }
        })

        return entriesArray
    }
}

export { HashMap }