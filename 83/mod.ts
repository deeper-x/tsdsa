export class ListNode {
    val: number;
    next: ListNode | null;

    /**
     * @param val The value of the node.
     * @param next The next node in the list.
     */
    constructor (val?: number, next?: ListNode | null) {
        this.val = (val === undefined ? 0 : val);
        this.next = (next === undefined ? null : next);
    }
}

/**
 * Deletes all duplicates from a sorted linked list such that each element appears only once.
 * The resulting list remains sorted.
 * * The algorithm uses a single pointer, 'current', to iterate through the list.
 * Because the list is sorted, any duplicate nodes will always be adjacent to each other.
 * * @param head The head of the sorted linked list.
 * @returns The head of the sorted linked list with duplicates removed.
 */
export function deleteDuplicates(head: ListNode | null): ListNode | null {
    // If the list is empty, return null immediately.
    if (head === null) {
        return null;
    }

    // Initialize the 'current' pointer to the head of the list.
    let current: ListNode | null = head;

    // Iterate through the list until 'current' or the node after 'current' is null.
    // We need to look ahead to compare the current node's value with the next node's value.
    while (current !== null && current.next !== null) {
        // Check if the current node's value is equal to the next node's value (a duplicate).
        if (current.val === current.next.val) {
            // If they are equal, it means current.next is a duplicate that needs to be removed.

            // To remove current.next, we simply bypass it by setting current.next 
            // to the node *after* current.next (i.e., current.next.next).
            // This effectively 'deletes' the duplicate node.
            // We do *not* move the 'current' pointer forward here, because the
            // node at the new current.next might also be a duplicate (e.g., [1, 1, 1, 2]).
            current.next = current.next.next;

            // Example 1: [1, 1, 2] -> current points to the first 1. next is 1.
            // current.next becomes 2. List is now [1, 2]. Loop continues.

            // Example 2: [1, 1, 1, 2] -> current points to the first 1. next is 1.
            // current.next becomes the third 1. List is now [1, 1, 2]. Loop continues.

        } else {
            // If the values are different, the current node is unique (at least relative
            // to the list processed so far). We can safely move to the next node.
            current = current.next;
        }
    }

    // Return the head of the modified list.
    return head;
}