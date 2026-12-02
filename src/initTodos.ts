import type { Todo } from "./types";
import { v4 as uuid } from "uuid";

export const initTodos: Todo[] = [
    {
        id: uuid(),
        name: "宿題",
        isDone: false,
        priority: 2,
        deadline: new Date(2026, 10, 2, 23, 59),
    },
    {
        id: uuid(),
        name: "テスト勉強",
        isDone: true,
        priority: 3,
        deadline: null,
    },
    {
        id: uuid(),
        name: "図書の返却",
        isDone: false,
        priority: 2,
        deadline: null,
    },
    {
        id: uuid(),
        name: "イラスト",
        tag: "趣味",
        isDone: true,
        priority: 1,
        deadline: new Date(2026, 10, 11),
    },
    ];