import { ListNode, deleteDuplicates } from "./mod.ts";
import { assertEquals } from "@std/assert";
/**
 * Helper function to convert an array to a linked list.
 * @param arr The array of numbers.
 * @returns The head of the generated linked list.
 */
export function arrayToList(arr: number[]): ListNode | null {
    if (arr.length === 0) {
        return null;
    }
    const head = new ListNode(arr[0]);
    let current = head;
    for (let i = 1; i < arr.length; i++) {
        current.next = new ListNode(arr[i]);
        current = current.next;
    }
    return head;
}

/**
 * Helper function to convert a linked list to an array.
 * @param head The head of the linked list.
 * @returns The array of numbers.
 */
export function listToArray(head: ListNode | null): number[] {
    const result: number[] = [];
    let current = head;
    while (current !== null) {
        result.push(current.val);
        current = current.next;
    }
    return result;
}


Deno.test("83::Test_1", () => {
    const list1 = arrayToList([1, 1, 2]);
    const res1 = deleteDuplicates(list1);

    const got = listToArray(res1);
    const expected = [1, 2];

    assertEquals(got, expected);

});

Deno.test("83::Test_2", () => {
    const list2 = arrayToList([1, 1, 2, 3, 3]);
    const res2 = deleteDuplicates(list2);

    const got = listToArray(res2);
    const expected = [1, 2, 3];

    assertEquals(got, expected);
});

Deno.test("83::Test_3", () => {
    const list3 = arrayToList([5, 5, 5, 5]);
    const res3 = deleteDuplicates(list3);

    const got = listToArray(res3);
    const expected = [5];

    assertEquals(got, expected);
});

Deno.test("83::Test_4 Test", () => {
    const list4 = arrayToList([]);
    const res4 = deleteDuplicates(list4);

    const got = listToArray(res4);
    const expected: number[] = [];

    assertEquals(got, expected);
});

