function remove (key) {
        const index = this._hash(key)
        const nodeList = this.buckets[index]

        if (nodeList.head === null) return false

        let current = nodeList.head
        console.log(current)
        let previous = null
        let wasRemoved = false

        while (current.next !== null) {
            if (current.key === key) {
                if (previous === null) {
                    nodeList.head = current.next
                    wasRemoved = true
                } else {
                    previous.next = current.next
                    current = current.next
                    wasRemoved = true
                }
            }
            previous = current
            current = current.next
        }

        if (current.next === null) {
            if (current.key === key) {
                if (previous === null) {
                    nodeList.head = null
                    wasRemoved = true
                }
                previous.next = current.next
                current = current.next
                wasRemoved = true
            }
        }

        return wasRemoved
    }