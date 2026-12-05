export const students = [
    { id: 1, name: "bob", course: "computing" },
    { id: 2, name: "alice", course: "computing" },
    { id: 3, name: "john", course: "computing" },
    { id: 4, name: "jane", course: "computing" },
    { id: 5, name: "mike", course: "computing" },
];
let nxtId = 6;

export function generateId() {
    return nxtId++;
}