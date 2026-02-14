class keyNode {
    constructor (key) {
        this.key = key
        this.next = null
    }
}

class Node {
    constructor (key, value) {
        this.key = key
        this.value = value
        this.next = null
    }
}

class keyLinkedLists {
    constructor () {
        this.head = null
        this.size = 0
    }

    append (key) {
        const newNode = new keyNode(key)

        if (this.head ===  null) {
            this.head = newNode
            return
        }
        
        let current = this.head

        while (current.next !== null) {
            current = current.next
        }

        current.next = newNode
    }
}

class LinkedLists {
    constructor () {
        this.head = null
        this.size = 0
    }

    append (key, value) {
        const newNode = new Node(key, value)

        if (this.head ===  null) {
            this.head = newNode
            return
        }
        
        let current = this.head

        while (current.next !== null) {
            current = current.next
        }

        current.next = newNode
    }
}

export { LinkedLists, keyLinkedLists, Node, keyNode }